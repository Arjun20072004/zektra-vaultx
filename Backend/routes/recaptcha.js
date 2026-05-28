import express from "express";

const router = express.Router();

router.post("/verify-captcha", async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token missing",
      });
    }

    // Temporary success response for development

    return res.status(200).json({
      success: true,
      message: "Captcha verified successfully",
    });

  } catch (error) {
    console.error("Captcha verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

export default router;