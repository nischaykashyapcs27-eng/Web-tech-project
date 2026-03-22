import express from 'express'
import { body, param, validationResult } from 'express-validator'
import News from '../models/News.js'

const router = express.Router()

// Create news
router.post('/',
  body('title').isString().notEmpty(),
  body('category').optional().isIn(['Exam','Event','Placement','General']),
  async (req,res,next)=>{
    try{
      const errors = validationResult(req)
      if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
      const n = new News(req.body)
      await n.save()
      res.status(201).json(n)
    }catch(e){next(e)}
  }
)

// List news with optional category filter
router.get('/', async (req,res,next)=>{
  try{
    const { category } = req.query
    const q = category ? { category } : {}
    const items = await News.find(q).sort({ pinned: -1, createdAt: -1 }).limit(200)
    res.json(items)
  }catch(e){next(e)}
})

// Toggle pinned or update
router.patch('/:id', param('id').isMongoId(), async (req,res,next)=>{
  try{
    const update = req.body
    const updated = await News.findByIdAndUpdate(req.params.id, update, { new: true })
    if(!updated) return res.status(404).json({ error: 'Not found' })
    res.json(updated)
  }catch(e){next(e)}
})

// Delete
router.delete('/:id', param('id').isMongoId(), async (req,res,next)=>{
  try{
    const del = await News.findByIdAndDelete(req.params.id)
    if(!del) return res.status(404).json({ error: 'Not found' })
    res.json({ ok: true })
  }catch(e){next(e)}
})

export default router
