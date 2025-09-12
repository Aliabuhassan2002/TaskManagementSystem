const Contact = require("../models/Contact");

// Submit a new contact form
const submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields: name, email, and message",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    // Create contact entry
    const contact = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
      contact: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        message: contact.message,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while submitting contact form",
      error: error.message,
    });
  }
};

// Get all contact submissions (protected - for admin)
const getContactSubmissions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("respondedBy", "username email");

    const total = await Contact.countDocuments();

    res.status(200).json({
      success: true,
      contacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching contact submissions",
      error: error.message,
    });
  }
};

// Get single contact submission (protected - for admin)
const getContactSubmission = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).populate(
      "respondedBy",
      "username email"
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact submission not found",
      });
    }

    res.status(200).json({
      success: true,
      contact,
    });
  } catch (error) {
    console.error("Get contact error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching contact submission",
      error: error.message,
    });
  }
};

// Update contact response (protected - for admin)
const respondToContact = async (req, res) => {
  try {
    const { responseMessage } = req.body;
    const userId = req.user.id; // From auth middleware

    if (!responseMessage) {
      return res.status(400).json({
        success: false,
        message: "Please provide a response message",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        responded: true,
        response: {
          message: responseMessage,
          respondedAt: new Date(),
          respondedBy: userId,
        },
      },
      { new: true, runValidators: true }
    ).populate("respondedBy", "username email");

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact submission not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Response saved successfully",
      contact,
    });
  } catch (error) {
    console.error("Respond to contact error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while saving response",
      error: error.message,
    });
  }
};

// Delete contact submission (protected - for admin)
const deleteContactSubmission = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact submission not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact submission deleted successfully",
    });
  } catch (error) {
    console.error("Delete contact error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting contact submission",
      error: error.message,
    });
  }
};

module.exports = {
  submitContactForm,
  getContactSubmissions,
  getContactSubmission,
  respondToContact,
  deleteContactSubmission,
};
