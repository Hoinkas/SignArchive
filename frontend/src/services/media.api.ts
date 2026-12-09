import { apiDelete, apiPatch, apiPost } from './client'
import type { IMediaAttached, IMediaToDB } from '@src/models/media.model'

export const mediaApi = {
  create: (data: IMediaToDB): Promise<IMediaAttached> =>
    apiPost<IMediaToDB, IMediaAttached>('/media', data).then((r) => r.data),
  update: (mediaId: string, data: Partial<IMediaAttached>): Promise<void> =>
    apiPatch<Partial<IMediaAttached>>(`/media/${mediaId}`, data).then(() => undefined),
  delete: (mediaId: string): Promise<void> =>
    apiDelete(`/media/${mediaId}`).then(() => undefined)
}