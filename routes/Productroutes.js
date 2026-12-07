import express from 'express'
import { 
        getAllproducts,
        getProductById, 
        createproduct,
        deleteproduct,
        updateproduct
} from '../controllers/productcontroller.js'
// Create  router.
const router = express.Router();

//Get all products
router.get('/', getAllproducts);

//Get one product by ID
router.get('/:id', getProductById)

//Post a new product.
router.post('/', createproduct);

//Delete product.
router.delete('/:id', deleteproduct);

//Update product.
router.put('/:id', updateproduct)
 

export default router;