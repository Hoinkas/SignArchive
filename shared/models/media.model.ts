import type { IBaseModelAttached } from './base.interface'

export interface IMedia {
  signId: string
  videoUrl: string
  thumbnailUrl: string
  signingPerson: string
  videoSource: string
  description?: string
}

export type IMediaAttached = IMedia & IBaseModelAttached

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
  videoUrl: '',
  thumbnailUrl: '',
  signingPerson: '',
  videoSource: '',
  description: undefined
}