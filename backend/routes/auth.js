import express from 'express'
import {login, verify} from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'
const router =express.Router()

router.post('/login',login)
router.get('/verify',authMiddleware, verify)

export default router

//import this file in index.js file in server