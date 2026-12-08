import { Router } from 'express'
import { asyncHandler } from '../middlewares/middleware'
import { signController } from '../controllers/sign.controller'

export const signRouter = Router()
signRouter.route('/').get(asyncHandler(signController.list))
signRouter.route('/').post(asyncHandler(signController.create))
signRouter
  .route('/:signId')
  .get(asyncHandler(signController.details))
  .patch(asyncHandler(signController.update))
  .delete(asyncHandler(signController.delete))

  // .patch(requireAdmin, asyncHandler(signController.update))
  // .delete(requireAdmin, asyncHandler(signController.delete))
