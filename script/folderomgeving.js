let appProgramList = document.querySelector(".folderprogram_container");

let folderomgeving = document.querySelector(".folder_omgeving");
let current_location = document.querySelector(".welkeomgeving_text");
let folder_name = document.querySelector(".folder_location");

// Functie om folders of programma's in een bepaalde folderomgeving te zetten
function addFolderProgram(text, url){
    let container = document.createElement("div");
    container.classList += 'folder-program';
    container.id = text;

    container.setAttribute('onclick', "popupOpen('cantopen')");

    if (text == 'CANDA') {
         container.setAttribute('onclick', 'showFolderOmgeving("canda_folder")');
    }

    if (text == 'Characters') {
        container.setAttribute('onclick', 'showFolderOmgeving("characters_folder")');
    }

    if (text == 'AI') {
        container.setAttribute('onclick', 'showFolderOmgeving("AI_folder")');
    }
    
    if (text == 'CAINE') {
        container.setAttribute('onclick', 'terminal()');
    }
   

    let icon_container = document.createElement("div");
    icon_container.classList = 'folderprogram_icon';

    let icon_img = document.createElement("img");
    icon_img.src = url;

    let appProgramText = document.createElement("div");
    appProgramText.className += "folderprogram_text";
    appProgramText.innerHTML = text;

    appProgramList.appendChild(container);
    container.appendChild(icon_container);
    icon_container.appendChild(icon_img);
    container.appendChild(appProgramText);
}

async function readJsonFile(filePath) {
    try {
        const response = await fetch(filePath)

        if (!response.ok) {
            throw new Error(`Failed to load file: ${response.status}`)
        }

        const jsonData = await response.json()
        return jsonData
    } catch (error) {
        console.error('Error reading JSON file:', error)
        throw error
    }
}

// Functie om folderomgevingen te tonen
function showFolderOmgeving(name) {
    let howmanyDelete = appProgramList.childElementCount;
    console.log(howmanyDelete);

    for (let x = 0; x < howmanyDelete; x++) {
        deleteInside();
    }

    if (name == 'os explorer') {
        folderomgeving.style.display = "block";
        current_location.innerHTML = "(C:)"
        folder_name.innerHTML = "Exploring - C:\\";

        readJsonFile('../data/osexplorer_files.json')
        .then(data => {
            console.log('Loading files:', data)
            data.files.forEach(file => {
                addFolderProgram(file.name, file.filename);

            });
        })
        .catch(error => {
            console.error('Failed to load files:', error)
        })

    }

    if (name == 'canda_folder') {
        current_location.innerHTML = "CANDA"
        folder_name.innerHTML = "C:\\CANDA";

        readJsonFile('../data/canda_files.json')
        .then(data => {
            console.log('Loading files:', data)
            data.files.forEach(file => {
                addFolderProgram(file.name, file.filename);

            });
        })
        .catch(error => {
            console.error('Failed to load files:', error)
        })
    }

    if (name == 'characters_folder') {
        current_location.innerHTML = "Characters"
        folder_name.innerHTML = "C:\\CANDA\\Characters";

        readJsonFile('../data/characters_files.json')
        .then(data => {
            console.log('Loading files:', data)
            data.files.forEach(file => {
                addFolderProgram(file.name, file.filename);

            });
        })
        .catch(error => {
            console.error('Failed to load files:', error)
        })
    }

    if (name == 'AI_folder') {
        current_location.innerHTML = "AI"
        folder_name.innerHTML = "C:\\CANDA\\Characters\\AI";

        readJsonFile('../data/ai_files.json')
        .then(data => {
            console.log('Loading files:', data)
            data.files.forEach(file => {
                addFolderProgram(file.name, file.filename);
            });
        })
        .catch(error => {
            console.error('Failed to load files:', error)
        })
    }

}

function closeFolderOmgeving() {
    folderomgeving.style.display = 'none';
}

function deleteInside() {
    let deleteElement = document.querySelector(".folder-program");
    appProgramList.removeChild(deleteElement);
}

function bar() {
    window.alert("can't load windows.apps(error code=432)");

}