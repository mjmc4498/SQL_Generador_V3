import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Obtener la ruta absoluta del archivo index.html
        html_file_path = os.path.abspath('index.html')

        await page.goto(f'file://{html_file_path}')

        # Esperar a que la página se cargue completamente
        await page.wait_for_load_state('networkidle')

        # Tomar una captura de pantalla de la página inicial
        await page.screenshot(path='jules-scratch/verification/01_bootstrap_initial.png')

        # Hacer clic en "Validar cabeceras de columnas"
        await page.click('a[data-module="validate-column-headers"]')
        await page.wait_for_selector('h2:has-text("Validar cabeceras de columnas")')
        await page.screenshot(path='jules-scratch/verification/02_bootstrap_column_headers.png')

        # Hacer clic en "Validar conteo de registros" y generar SQL
        await page.click('a[data-module="validate-record-count"]')
        await page.wait_for_selector('h2:has-text("Validar conteo de registros")')
        await page.click('button:has-text("Generar SQL")')
        await page.screenshot(path='jules-scratch/verification/03_bootstrap_record_count_sql.png')

        await browser.close()

asyncio.run(main())
