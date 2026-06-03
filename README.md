# Duplicates

Aplicación desarrollada en Python para la detección de archivos duplicados dentro del sistema de archivos.

## Características

* Búsqueda recursiva de archivos.
* Detección automática de duplicados.
* Interfaz web sencilla y fácil de usar.
* Arquitectura ligera y fácil de mantener.
* Comunicación entre cliente y servidor mediante un único endpoint.

## Tecnologías utilizadas

* Python
* Flask
* HTML
* CSS
* JavaScript

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/alvaromolina036/duplicates.git
cd duplicates
```

Crea un entorno virtual:

```bash
python -m venv venv
```

Activa el entorno virtual:

**Windows**

```bash
venv\Scripts\activate
```

**Linux/Mac**

```bash
source venv/bin/activate
```

Instala las dependencias:

```bash
pip install -r requirements.txt
```

## Ejecución

Inicia el servidor:

```bash
python app.py
```

Una vez iniciado, abre la aplicación en tu navegador y pulsa el botón de búsqueda para comenzar el análisis de archivos duplicados.

## Funcionamiento

1. El usuario inicia la búsqueda desde la interfaz web.
2. La aplicación recorre de forma recursiva los directorios del sistema.
3. Se comparan los archivos para detectar coincidencias.
4. Los archivos duplicados se agrupan y se envían al cliente.
5. Los resultados se muestran en pantalla de forma organizada.

## Endpoint disponible

### GET /getDuplicates

Obtiene la lista de archivos duplicados encontrados durante el análisis.

## Objetivo del proyecto

Este proyecto ha sido desarrollado con fines académicos para aplicar conceptos relacionados con:

* Programación en Python.
* Gestión del sistema de archivos.
* Desarrollo de APIs REST.
* Comunicación cliente-servidor.
* Diseño de interfaces web.

## Autor

Álvaro Molina
