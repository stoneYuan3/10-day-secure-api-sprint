import { db } from "../prisma/db";
import { Router } from "express";
import { bookmarkIdSchema, createBookmarkSchema, updateBookmarkSchema } from "../validation/bookmarks";

const router = Router()
const database = db.orm.public.Bookmark

router.get("/:id", async (req, res) => {
    const parsed = bookmarkIdSchema.safeParse(req.params.id)
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.issues })
    }
    const markId = parsed.data
    const bookmark = await database.where({ id: markId }).first({ id: markId })
    if (!bookmark) {
        return res.status(404).json({ error: "bookmark not found" })
    }
    res.json(bookmark)
})
router.post("/", async (req, res) => {
    const parsed = createBookmarkSchema.safeParse(req.body)
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.issues })
    }
    const bookmark = await database.create(parsed.data)
    res.status(201).json(bookmark)
})
router.put("/:id", async (req,res) => {
    const markId = bookmarkIdSchema.safeParse(req.params.id)
    if(!markId.success) {
        return res.status(400).json({ error: markId.error.issues });
    }
    const updateReq = updateBookmarkSchema.safeParse(req.body)
    if(!updateReq.success) {
        return res.status(400).json({ error: updateReq.error.issues });
    }    
    const result = await database.where({id: markId.data}).updateFirst(updateReq.data)
    if (!result) {
    return res.status(404).json({ error: 'Bookmark not found' });
    }    
    res.json(result)
})
router.delete("/:id", async (req,res) => {
    const markId = bookmarkIdSchema.safeParse(req.params.id)
    if(!markId.success) {
        return res.status(400).json({ error: markId.error.issues });
    }
    const deleteMark = await database.where({id: markId.data}).deleteFirst();
    if(!deleteMark) {
        return res.status(404).json({ error: 'Target bookmark does not exist' });
    }
    res.status(204).end()
})


export default router