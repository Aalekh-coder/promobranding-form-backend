import Form from "../models/Form.js";
import sendWelcomeEmail from "../utils/nodeMail.js";

export const createForm = async (req, res) => {
  try {
    const {
      platform,
      platformEmail,
      name,
      phone,
      email,
      product,
      place,
      priceRange,
      message
    } = req.body;

    if (!platform && !name && !phone && !email && !place && !platformEmail) {
      return res.status(500).json({
        message: "please fill appropriate info",
        success: false,
      });
    }

    const newForm = new Form({
      platform,
      platformEmail,
      name,
      phone,
      email,
      product,
      place,
      priceRange,
      message,
    });

    await newForm.save();

    res.status(201).json({
      success: true,
      message: "thanks for filling the form",
      data: newForm,
    });

    sendWelcomeEmail(newForm);
    console.log("Email sent successfully" , newForm);
  
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while creating the form",
      success: false,
    });
  }
};

export const deleteForm = async (req, res) => {
  try {
    const { id } = req.params;
    const form = await Form.findByIdAndDelete(id);

    if (!form) {
      return res.status(404).json({
        message: "Form not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Form deleted successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while deleting the form",
      success: false,
    });
  }
};

export const getLastForm = async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 }).limit(30);
    res.status(200).json({
      success: true,
      message: "Successfully retrieved the last 30 forms.",
      data: forms,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while retrieving forms",
      success: false,
    });
  }
};
