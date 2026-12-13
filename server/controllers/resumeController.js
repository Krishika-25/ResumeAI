
const { PDFParse } = require("pdf-parse");
const fs = require("fs");
const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/geminiService");

const uploadResume = async (req, res) => {
    let parser;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF resume.",
            });
        }
        console.log("UPLOADED FILE:", req.file);
        console.log("FILE PATH:", req.file.path);
        console.log("FILE EXISTS:", fs.existsSync(req.file.path));

        const { jobRole } = req.body;

        if (!jobRole || !jobRole.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your target job role.",
            });
        }

        const filePath = req.file.path;

        if (!fs.existsSync(filePath)) {
            throw new Error(`Uploaded file not found: ${filePath}`);
        }

        parser = new PDFParse({
            data: fs.readFileSync(filePath),
        });

        const result = await parser.getText();
        const extractedText = result.text.trim();

        if (!extractedText) {
            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF.",
            });
        }

        const analysis = await analyzeResume(extractedText, jobRole);

        // Save the analysis in MongoDB
        const savedResume = await Resume.create({
            user: req.user.id,
            originalName: req.file.originalname,
            jobRole: jobRole.trim(),
            score: analysis.score,
            analysis,
        });
        console.log("RESUME SAVED TO MONGODB:", savedResume._id);

        res.status(200).json({
            success: true,
            message: "Resume analyzed and saved successfully!",
            resume: savedResume,
            analysis,
        });

    } catch (error) {
        console.error("Resume processing error:", error);

        res.status(500).json({
            success: false,
            message: "Resume analysis failed.",
        });

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};

const getMyResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: resumes.length,
            resumes,
        });
    } catch (error) {
        console.error("Fetch resumes error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch resume history.",
        });
    }
};

const getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume analysis not found.",
            });
        }

        res.status(200).json({
            success: true,
            resume,
        });

    } catch (error) {
        console.error("Fetch resume details error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch resume analysis.",
        });
    }
};

const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume analysis not found.",
            });
        }

        res.status(200).json({
            success: true,
            message: "Resume analysis deleted successfully.",
        });

    } catch (error) {
        console.error("Delete resume error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete resume analysis.",
        });
    }
};


module.exports = {
    uploadResume,
    getMyResumes,
    getResumeById,
    deleteResume,
};
