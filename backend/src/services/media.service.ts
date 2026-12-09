import { nanoid } from 'nanoid'
import { getDb } from '../db/client'
import fs from 'fs'
import path from 'path'
import { IMedia, IMediaAttached, IMediaToDB, mediaTemplate } from '../models/media.model'
import { fillMissingValues } from '../utils/fillMissingValues'
import { buildUpdateQuery } from '../utils/buildUpdateQuery'

// FIND
function findMediaById(mediaId: string): IMediaAttached {
  return getDb().prepare('SELECT * FROM sign WHERE id = ?').get(mediaId) as IMediaAttached
}

export function findMediaBySignId(signId: string): IMediaAttached[] {
  const videos = getDb()
    .prepare('SELECT * FROM media WHERE signId = ?')
    .all(signId) as IMediaAttached[]

  return videos
}

// CREATE
export function createMedia(data: IMedia): IMediaAttached {
  const media: IMediaAttached = {
    ...data,
    id: nanoid(),
  }

  getDb()
    .prepare(
      `INSERT INTO media (id, signId, signingPerson, videoSource, videoUrl, thumbnailUrl, description)
      VALUES (@id, @signId, @signingPerson, @videoSource, @videoUrl, @thumbnailUrl, @description)`
    )
    .run(fillMissingValues<IMedia>(media, mediaTemplate))

  return media
}

// UPDATE
export function updateMedia(mediaId: string, data: Partial<IMedia>): void {
  buildUpdateQuery('media', mediaId, data as Record<string, unknown>)
}

// DELETE
import { VIDEOS_DIR, THUMBNAILS_DIR } from '../config'

export function deleteMedia(mediaId: string): void {
  const media = findMediaById(mediaId)
  if (!media) return

  getDb().prepare('DELETE FROM media WHERE id = ?').run(mediaId)

  const deleteFile = (url: string | undefined, dir: string): void => {
    if (!url) return
    const filePath = path.resolve(dir, path.basename(url))
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
  }

  deleteFile(media.videoUrl, VIDEOS_DIR)
  deleteFile(media.thumbnailUrl, THUMBNAILS_DIR)
}
