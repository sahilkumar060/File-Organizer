const fs = require('fs');
const path = require('path');

const targetFolder = path.join(__dirname, "test-folder");

const fileTypes = {
    Images: [".jpg", ".png", "jpeg"],
    Documents: [".pdf", ".docx", "doc"],
    Music: [".mp3", ".wav", "aac"],
    Videos: [".mp4", ".mkv", "avi"],

};
const files = fs.readdirSync(targetFolder);

files.forEach((file) => {
    const fullPath = path.join(targetFolder, file);

    if (fs.lstatSync(fullPath).isDirectory()) {
        return;
    }

    const ext = path.extname(file).toLowerCase();

    let folderName = "Other";

    for (const [category, extension] of Object.entries(fileTypes)) {
        if (extension.includes(ext)) {
            folderName = category;
            break;
        }
    }
    const destFolder = path.join(targetFolder, folderName)

    if (!fs.existsSync(destFolder)) {
        fs.mkdirSync(destFolder);
    }

    const destPath = path.join(destFolder, file);
    fs.renameSync(fullPath, destPath)
    console.log(`Moved ${file} -> ${folderName}/`);

})

console.log("\nFolder Organization Complete");


