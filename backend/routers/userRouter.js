import express from "express";
import {
    addNewAdmin,
    addnewDoctor,
    getAllDoctors,
    getUesrDetails,
    login,
    logoutAdmin,
    logoutPatient,
    patientReguster,
} from "../controller/userController.js";
import {
    isAdminAuthenticated,
    isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.post("/patient/register", patientReguster);
router.post("/login", login);

router.post("/admin/addnew", isAdminAuthenticated, addNewAdmin);
router.get("/doctors", getAllDoctors);

router.get("/admin/me", isAdminAuthenticated, getUesrDetails);
router.get("/patient/me", isPatientAuthenticated, getUesrDetails);

router.get("/admin/logout", isAdminAuthenticated, logoutAdmin);
router.get("/patient/logout", logoutPatient);

router.post("/doctor/addnew", isAdminAuthenticated, addnewDoctor);

export default router;