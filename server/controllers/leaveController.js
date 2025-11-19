import Leave from "../models/Leave.js";

export const addLeave = async (req, res) => {
  try {
    const { staffName, startDate, endDate, reason } = req.body;

    const leave = new Leave({
      staffName,
      startDate,
      endDate,
      reason,
      createdBy: req.user._id, 
    });

    await leave.save();

    res.status(201).json({
      success: true,
      message: "Leave request submitted",
      leave,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate
    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    // Update in DB
    const updated = await Leave.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Leave not found",
      });
    }

    res.json({
      success: true,
      message: `Leave ${status} successfully`,
      leave: updated,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};


export const getLeavesByUser = async (req, res) => {
  try {
    const leaves = await Leave.find({ createdBy: req.user._id });
    res.json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const deleteLeave = async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Leave deleted" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
