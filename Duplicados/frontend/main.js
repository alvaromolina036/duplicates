const buscarBtn = document.getElementById("buscarBtn")
const lista = document.getElementById("listaDuplicados")
const rutaInput = document.getElementById("ruta")
const statusText = document.getElementById("statusText")
const totalFiles = document.getElementById("totalFiles")
const duplicateGroups = document.getElementById("duplicateGroups")
const duplicateFiles = document.getElementById("duplicateFiles")
const wastedBytes = document.getElementById("wastedBytes")
const groupCount = document.getElementById("groupCount")

let chart

buscarBtn.addEventListener("click", buscar)

async function buscar(){
    const ruta = rutaInput.value.trim()

    if(!ruta){
        showError("Introduce una ruta para analizar.")
        rutaInput.focus()
        return
    }

    setLoading(true)

    try{
        const response = await fetch(`http://localhost:8010/duplicates?path=${encodeURIComponent(ruta)}`)
        const data = await response.json()

        if(data.error){
            showError(data.error)
            return
        }

        mostrarResumen(data.summary)
        mostrarDuplicados(data.duplicates)
        actualizarGrafica(data.summary)
        statusText.textContent = "Analisis completado."
    }catch(error){
        console.error(error)
        showError("No se pudo conectar con el backend.")
    }finally{
        setLoading(false)
    }
}

function mostrarResumen(summary){
    totalFiles.textContent = summary.total_files.toLocaleString("es-ES")
    duplicateGroups.textContent = summary.duplicate_groups.toLocaleString("es-ES")
    duplicateFiles.textContent = summary.duplicate_files.toLocaleString("es-ES")
    wastedBytes.textContent = formatBytes(summary.wasted_bytes)
}

function mostrarDuplicados(grupos){
    lista.innerHTML = ""
    groupCount.textContent = grupos.length === 1 ? "1 grupo" : `${grupos.length} grupos`

    if(grupos.length === 0){
        const empty = document.createElement("li")
        empty.className = "empty-state"
        empty.textContent = "No se encontraron duplicados."
        lista.appendChild(empty)
        return
    }

    grupos.forEach((grupo, index) => {
        const titulo = document.createElement("li")
        titulo.className = "group-title"
        titulo.textContent = `Grupo ${index + 1} - ${formatBytes(grupo[0].size)} - ${grupo.length} archivos`
        lista.appendChild(titulo)

        grupo.forEach(archivo => {
            const li = document.createElement("li")
            li.className = "file-row"

            const name = document.createElement("strong")
            name.textContent = archivo.name

            const ruta = document.createElement("div")
            ruta.className = "ruta"
            ruta.textContent = archivo.path

            li.appendChild(name)
            li.appendChild(ruta)

            li.addEventListener("click", () => {
                ruta.style.display = ruta.style.display === "block" ? "none" : "block"
            })

            lista.appendChild(li)
        })
    })
}

function actualizarGrafica(summary){
    const duplicados = summary.duplicate_files
    const normales = Math.max(summary.total_files - duplicados, 0)

    crearGrafica(duplicados, normales)
}

function crearGrafica(duplicados, normales){
    const ctx = document.getElementById("pieChart")

    if(chart) chart.destroy()

    chart = new Chart(ctx,{
        type:"pie",
        data:{
            labels:["Duplicados","Normales"],
            datasets:[{
                data:[duplicados, normales],
                backgroundColor:["#d94f45", "#2f7d6d"]
            }]
        },
        options:{
            plugins:{
                legend:{
                    position:"bottom"
                }
            }
        }
    })
}

function setLoading(isLoading){
    buscarBtn.disabled = isLoading
    buscarBtn.textContent = isLoading ? "Buscando..." : "Buscar"

    if(isLoading){
        statusText.textContent = "Analizando archivos. Puede tardar si la carpeta tiene muchos datos."
        lista.innerHTML = ""
        groupCount.textContent = "Buscando"
    }
}

function showError(message){
    statusText.textContent = message
    groupCount.textContent = "Error"
}

function formatBytes(bytes){
    if(bytes === 0) return "0 B"

    const units = ["B", "KB", "MB", "GB", "TB"]
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
    const value = bytes / Math.pow(1024, index)

    return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[index]}`
}
