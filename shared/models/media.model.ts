import type { IBaseModelAttached } from './base.interface'

export interface IMedia {
  signId: string
  signingPerson: string
  videoSource: string
  videoUrl?: string
  thumbnailUrl?: string
  description?: string
}

export type IMediaAttached = IMedia & IBaseModelAttached

// TO BACKEND
export interface IMediaToDB extends Omit<IMedia, 'videoUrl' | 'thumbnailUrl'> {
  videoFile?: File
  thumbnailFile?: File
}

// TEMPLATES
export const mediaTemplate: Record<keyof IMedia, null> = {
  signId: null,
  videoUrl: null,
  thumbnailUrl: null,
  signingPerson: null,
  videoSource: null,
  description: null
}

export const emptyMedia: IMedia = {
  signId: '',
  videoUrl: undefined,
  thumbnailUrl: undefined,
  signingPerson: '',
  videoSource: '',
  description: undefined
}