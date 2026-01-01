import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtén el nombre del archivo actual y el directorio
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cambia esta ruta a la carpeta principal de imágenes
const imagesDirectory = path.join(__dirname, 'images');

// Función para generar el archivo index.js para una carpeta dada
const generateIndexFile = (directoryPath, folderName) => {
    const outputPath = path.join(directoryPath, `${folderName}.js`);

    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            return console.log('Unable to scan directory: ' + err);
        }

        let importStatements = '';
        let exportStatements = 'export default {\n';

        files.forEach((file, index) => {
            if (file !== `${folderName}.js`) { // Ignorar el archivo de índice si ya existe
                const variableName = `image${index}`;
                importStatements += `import ${variableName} from './${file}';\n`;
                exportStatements += `    "${file}": ${variableName},\n`;
            }
        });

        exportStatements += '};\n';

        const fileContent = importStatements + '\n' + exportStatements;

        fs.writeFile(outputPath, fileContent, (err) => {
            if (err) {
                return console.log('Unable to write file: ' + err);
            }

            console.log(`Index file has been generated successfully in ${directoryPath}!`);
        });
    });
};

// Escanea el directorio principal de imágenes
fs.readdir(imagesDirectory, (err, folders) => {
    if (err) {
        return console.log('Unable to scan images directory: ' + err);
    }

    folders.forEach((folder) => {
        const folderPath = path.join(imagesDirectory, folder);
        if (fs.statSync(folderPath).isDirectory()) {
            generateIndexFile(folderPath, folder);
        }
    });
});