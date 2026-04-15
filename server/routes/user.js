import express from 'express'
import {
    getUsers,
    getUser,
    getEmployeeClients,
    filterUser,
    createClient,
    createEmployee,
    updateRole,
    deleteUser,
    getClients,
    getEmployees,
    deleteWholeCollection,
    updateUser
} from '../controllers/user.js'
import {verifyManager, verifyEmployee, verifyToken, verifySuperAdmin, verifyIsSameUser} from '../middleware/auth.js'
import {selectUserIdFromParams} from "../helpers/user.js";
import {validateCreateClientBody} from "../middleware/validate-create-client-body.js";
import {validateCreateEmployeeBody} from "../middleware/validate-create-employee-body.js";
import {validateUpdateUserBody} from "../middleware/validate-update-user-body.js";

const router = express.Router()


// GET
router.get('/get/all', verifyToken, verifyManager, getUsers)
router.get('/get/single/:userId', verifyToken, verifyIsSameUser(selectUserIdFromParams("userId"), ['manager', 'super_admin']),  getUser)
router.get('/get/clients', verifyToken, verifyEmployee, getClients)
router.get('/get/clients/employee', verifyToken, verifyEmployee, getEmployeeClients)
router.get('/get/employees', verifyToken, verifyEmployee, getEmployees)
router.get('/filter', verifyToken, verifyEmployee, filterUser)

// POST 
router.post('/create/client',
    verifyToken,
    verifyEmployee,
    validateCreateClientBody,
    createClient)
router.post('/create/employee', verifyToken, verifyManager, validateCreateEmployeeBody, createEmployee)

// PUT
router.put('/update-role/:userId', verifyToken, verifyManager, updateRole);
router.put('/update/:userId',
    verifyToken,
    validateUpdateUserBody,
    verifyIsSameUser(selectUserIdFromParams("userId"), ['manager', 'super_admin']),
    updateUser)

// DELETE
router.delete('/delete/:userId', verifyToken, verifySuperAdmin, deleteUser)
router.delete('/delete-whole-collection', deleteWholeCollection)

export default router