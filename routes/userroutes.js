import express from 'express';
import {
        getAllUsers,
        getUserById,
        updateuser
    
        } from '../controllers/usercontroller.js';

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateuser)



export default router;