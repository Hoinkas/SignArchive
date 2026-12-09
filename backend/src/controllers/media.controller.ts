import { Request, Response } from 'express'
import * as mediaService from '../services/media.service'
import { param } from '../utils/helpers.functions'
import path from 'path'
import { VIDEOS_URL, THUMBNAILS_URL } from '../config'
import { generateThumbnail } from '../utils/generateThumbnail'

export const mediaController = {
  // create: async (req: Request, res: Response): Promise<void> => {
  //   const result = mediaService.createMedia(req.body)

  //   if (!result) {
  //     res.status(404).json({ error: 'Media not created' })
  //     return
  //   }

  //   res.status(201).json(result)
  // },
  // update: async (req: Request, res: Response): Promise<void> => {
  //   try {
  //     mediaService.updateMedia(param(req, 'signId'), req.body)
  //     res.status(204).send()
  //   } catch {
  //     res.status(404).json({ error: 'Sign not found' })
  //   }
  // },
  create: async(req: Request, res: Response): Promise<void>  => {
    const files = req.files as {
      videoFile?: Express.Multer.File[]
      thumbnailFile?: Express.Multer.File[]
    }

    const videoFile = files?.videoFile?.[0]

    if (!videoFile) {
      res.status(400).json({ error: 'Missing video file' })
      return
    }

    let thumbnailFilename = files?.thumbnailFile?.[0]?.filename

    if (!thumbnailFilename) {
      try {
        await generateThumbnail(videoFile.filename)
      } catch (error) {
        res.status(500).json({ error: 'Failed to generate thumbnail' })
        return
      }

      thumbnailFilename = `${path.parse(videoFile.filename).name}.jpg`
    }

    const result = mediaService.createMedia({
      ...req.body,
      videoUrl: `${VIDEOS_URL}/${videoFile.filename}`,
      thumbnailUrl: `${THUMBNAILS_URL}/${thumbnailFilename}`,
    })

    res.status(201).json(result)
  },

  update: (req: Request, res: Response): void => {
    const files = req.files as {
      videoFile?: Express.Multer.File[]
      thumbnailFile?: Express.Multer.File[]
    }
    const videoFile = files?.videoFile?.[0]
    const thumbnailFile = files?.thumbnailFile?.[0]

    const data: Parameters<typeof mediaService.updateMedia>[1] = {
      ...req.body,
      ...(videoFile && { videoUrl: `${VIDEOS_URL}/${videoFile.filename}` }),
      ...(thumbnailFile && { thumbnailUrl: `${THUMBNAILS_URL}/${thumbnailFile.filename}` })
    }

    mediaService.updateMedia(param(req, 'mediaId'), data)
    res.status(204).send()
  },

  delete: async (req: Request, res: Response): Promise<void> => {
    mediaService.deleteMedia(param(req, 'mediaId'))
    res.status(204).send()
  }
}
