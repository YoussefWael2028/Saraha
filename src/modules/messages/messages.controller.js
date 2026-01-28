import express, { Router } from 'express'
import * as MS from './messages.service.js'
import { authentication } from '../../middleware/authentication.js'
import { validation } from '../../middleware/validation.js'
import * as MV from './messages.validation.js'
import { getMessage, sendMessage } from './messages.service.js';
const messageRouter = Router({
    strict:true,
    caseSensitive:true,
    mergeParams:true
})

messageRouter.post('/sendMessage',validation(MV.sendMessageSchema),sendMessage)
messageRouter.use(authentication)
messageRouter.get('/getMessage',validation(MV.getMessageSchema),getMessage)
messageRouter.get('/',validation(MV.getAllMessagesSchema),MS.getAllMessages)
messageRouter.delete('/:id',validation(MV.deleteMessageSchema),MS.deleteMessage)

export default messageRouter