
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Appointment } from "../models/appointmentSchema.js";
import { User } from "../models/userSchema.js";
import { parseDob } from "../utils/userHelpers.js";

export const postAppointments = catchAsyncErrors(async (req, res, next) => {
    const {
        firstName,
        lastName,
        email,
        phone,
        gender,
        dob,
        nic,
        appointment_date,
        department,
        doctor_firstName,
        doctor_lastName,
        hasVisited,
        address,
    } = req.body;

    if (
        !firstName ||
        !lastName ||
        !email ||
        !phone ||
        !gender ||
        !dob ||
        !nic ||
        !appointment_date ||
        !department ||
        !doctor_firstName ||
        !doctor_lastName ||
        !address
    ) {
        return next(new ErrorHandler("Please fill in the full form", 400));
    }

    // ✅ FIX: use shared parser
    const dobDate = parseDob(dob);

    const doctor = await User.find({
        firstName: doctor_firstName,
        lastName: doctor_lastName,
        role: "Doctor",
        doctorDepartment: department,
    });

    if (doctor.length === 0) {
        return next(new ErrorHandler("Doctor not found", 400));
    }
    if (doctor.length > 1) {
        return next(
            new ErrorHandler(
                "Doctor conflict — please contact us by email or phone",
                400
            )
        );
    }

    const doctorId = doctor[0]._id;
    const patientId = req.user._id;

    const appointment = await Appointment.create({
        firstName,
        lastName,
        email,
        phone,
        gender,
        dob: dobDate,
        nic,
        appointment_date,
        department,
        doctor: {
            firstName: doctor_firstName,
            lastName: doctor_lastName,
        },
        hasVisited: !!hasVisited,
        address,
        doctorId,
        patientId,
    });

    res.status(200).json({
        success: true,
        message: "Appointment sent successfully",
        appointment,
    });
});

export const getAllAppointments = catchAsyncErrors(async (req, res, next) => {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({
        success: true,
        appointments,
    });
});

export const updateAppointmentStatus = catchAsyncErrors(async (req, res, next) => {
    const { id } = req.params;
    const { status } = req.body;

    // ✅ FIX: only allow status changes, not arbitrary field overwrite
    if (!status || !["Pending", "Accepted", "Rejected"].includes(status)) {
        return next(new ErrorHandler("Invalid appointment status", 400));
    }

    const appointment = await Appointment.findByIdAndUpdate(
        id,
        { status },
        { new: true, runValidators: true }
    );

    if (!appointment) {
        return next(new ErrorHandler("Appointment not found", 404));
    }

    res.status(200).json({
        success: true,
        message: "Appointment status updated",
        appointment,
    });
});

export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
    const { id } = req.params;
    const appointment = await Appointment.findById(id);

    if (!appointment) {
        return next(new ErrorHandler("Appointment not found", 404));
    }

    await appointment.deleteOne();

    res.status(200).json({
        success: true,
        message: "Appointment deleted",
    });
});