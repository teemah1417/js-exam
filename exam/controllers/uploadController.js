const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (buffer, filename) => {
  return await cloudinary.uploader.upload_stream({
    resource_type: "auto",
    public_id: filename,
  });
};

exports.uploadSingle = async (req, res) => {
  try {
    const file = req.file;

    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "auto" },
      (error, result) => {
        if (error) return res.status(500).json({ error });
        res.json({ file: result });
      }
    );

    stream.end(file.buffer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.uploadMultiple = async (req, res) => {
  try {
    const files = req.files;

    const results = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { resource_type: "auto" },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );
            stream.end(file.buffer);
          })
      )
    );

    res.json({ files: results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.uploadMultipleFields = async (req, res) => {
  try {
    const files = req.files;
    const results = {};

    const fieldUploads = Object.entries(files).map(async ([field, files]) => {
      const uploads = await Promise.all(
        files.map(
          (file) =>
            new Promise((resolve, reject) => {
              const stream = cloudinary.uploader.upload_stream(
                { resource_type: "auto" },
                (error, result) => {
                  if (error) reject(error);
                  else resolve(result);
                }
              );
              stream.end(file.buffer);
            })
        )
      );
      results[field] = uploads;
    });

    await Promise.all(fieldUploads);

    res.json({ files: results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
