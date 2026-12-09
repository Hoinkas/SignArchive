import { Router } from "express"
import { asyncHandler } from "../middlewares/middleware"
import { mediaController } from "../controllers/media.controller"

export const mediaRouter = Router()
mediaRouter.route('/').post(asyncHandler(mediaController.create))
mediaRouter.route('/:mediaId')
  .patch(asyncHandler(mediaController.update))
  .delete(asyncHandler(mediaController.delete))