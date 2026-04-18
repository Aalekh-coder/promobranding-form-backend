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
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "some things error while create the creating the form",
      success: true,
    });
  }
};

export const deleteForm = async () => {
  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "some things error while create the creating the form",
      success: true,
    });
  }
};
export const editForm = async () => {
  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "some things error while create the creating the form",
      success: true,
    });
  }
};

export const getAllForm = async () => {
  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "some things error while create the creating the form",
      success: true,
    });
  }
};
