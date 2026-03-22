import express from 'express'
import { body, param, validationResult } from 'express-validator'
import Complaint from '../models/Complaint.js'

const router = express.Router()

// Create complaint
router.post('/',
  body('title').isString().notEmpty(),
  body('description').optional().isString(),
  body('department').optional().isString(),
  body('priority').optional().isIn(['Low','Medium','High']),
  async (req, res, next) => {
    try{
      const errors = validationResult(req)
      if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
      const c = new Complaint(req.body)
      await c.save()
      res.status(201).json(c)
    }catch(e){next(e)}
  }
)

// List complaints (with optional status filter)
router.get('/', async (req, res, next)=>{
  try{
    const { status } = req.query
    const q = status ? { status } : {}
    const items = await Complaint.find(q).sort({ createdAt: -1 }).limit(200)
    res.json(items)
  }catch(e){next(e)}
})

// Update complaint status
router.patch('/:id',
  param('id').isMongoId(),
  body('status').isIn(['Pending','In Progress','Resolved']),
  async (req, res, next)=>{
    try{
      const errors = validationResult(req)
      if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
      const updated = await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })
      if(!updated) return res.status(404).json({ error: 'Not found' })
      res.json(updated)
    }catch(e){next(e)}
  }
)

// Delete complaint
router.delete('/:id', param('id').isMongoId(), async (req,res,next)=>{
  try{
    const deleted = await Complaint.findByIdAndDelete(req.params.id)
    if(!deleted) return res.status(404).json({ error: 'Not found' })
    res.json({ ok: true })
  }catch(e){next(e)}
})

export default router
