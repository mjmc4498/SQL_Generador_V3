document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.list-group-item');
    const moduleContent = document.getElementById('module-content');
    const sqlTextarea = document.getElementById('sql-textarea');
    const copyButton = document.getElementById('copy-button');
    let activeLink = null;

    // Cargar el primer módulo por defecto
    const firstLink = navLinks[0];
    if (firstLink) {
        loadModule(firstLink.getAttribute('data-module'));
        firstLink.classList.add('active');
        activeLink = firstLink;
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            if (activeLink) {
                activeLink.classList.remove('active');
            }

            const moduleName = event.target.getAttribute('data-module');
            loadModule(moduleName);

            event.target.classList.add('active');
            activeLink = event.target;
        });
    });

    copyButton.addEventListener('click', () => {
        sqlTextarea.select();
        document.execCommand('copy');
    });

    function loadModule(moduleName) {
        moduleContent.innerHTML = '';
        sqlTextarea.value = '';
        let formHtml = '';
        let title = '';

        // Encontrar el texto del enlace para el título
        navLinks.forEach(link => {
            if(link.getAttribute('data-module') === moduleName) {
                title = link.textContent;
            }
        });

        switch (moduleName) {
            case 'validate-table-existence':
                formHtml = `
                    <div class="mb-3">
                        <label for="project-id" class="form-label">ID del Proyecto:</label>
                        <input type="text" id="project-id" class="form-control" value="iter-data-storage-pv">
                    </div>
                    <div class="mb-3">
                        <label for="dataset-id" class="form-label">ID del Dataset:</label>
                        <input type="text" id="dataset-id" class="form-control" value="raw_acsele">
                    </div>
                    <div class="mb-3">
                        <label for="table-id" class="form-label">ID de la Tabla:</label>
                        <input type="text" id="table-id" class="form-control" value="interseguror-mir_tecnica_vida_digital_reservas">
                    </div>
                `;
                break;
            case 'validate-column-headers':
                formHtml = `
                    <h5>Origen</h5>
                    <div class="mb-3">
                        <label for="source-project-id" class="form-label">ID del Proyecto Origen:</label>
                        <input type="text" id="source-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="source-dataset-id" class="form-label">ID del Dataset Origen:</label>
                        <input type="text" id="source-dataset-id" class="form-control" value="test">
                    </div>
                    <div class="mb-3">
                        <label for="source-table-id" class="form-label">ID de la Tabla Origen:</label>
                        <input type="text" id="source-table-id" class="form-control" value="base_consolidada_user_202506">
                    </div>
                    <hr>
                    <h5>Destino</h5>
                    <div class="mb-3">
                        <label for="dest-project-id" class="form-label">ID del Proyecto Destino:</label>
                        <input type="text" id="dest-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dest-dataset-id" class="form-label">ID del Dataset Destino:</label>
                        <input type="text" id="dest-dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="dest-table-id" class="form-label">ID de la Tabla Destino:</label>
                        <input type="text" id="dest-table-id" class="form-control" value="REPORTES_BASE_CONSOLIDADA">
                    </div>
                `;
                break;
            case 'validate-data-types':
                 formHtml = `
                    <h5>Origen</h5>
                    <div class="mb-3">
                        <label for="source-project-id" class="form-label">ID del Proyecto Origen:</label>
                        <input type="text" id="source-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="source-dataset-id" class="form-label">ID del Dataset Origen:</label>
                        <input type="text" id="source-dataset-id" class="form-control" value="test">
                    </div>
                    <div class="mb-3">
                        <label for="source-table-id" class="form-label">ID de la Tabla Origen:</label>
                        <input type="text" id="source-table-id" class="form-control" value="rescates_user_202506">
                    </div>
                    <hr>
                    <h5>Destino</h5>
                    <div class="mb-3">
                        <label for="dest-project-id" class="form-label">ID del Proyecto Destino:</label>
                        <input type="text" id="dest-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dest-dataset-id" class="form-label">ID del Dataset Destino:</label>
                        <input type="text" id="dest-dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="dest-table-id" class="form-label">ID de la Tabla Destino:</label>
                        <input type="text" id="dest-table-id" class="form-control" value="ADAPTACIONES_RESCATES">
                    </div>
                `;
                break;
            case 'validate-record-count':
                formHtml = `
                    <h5>Origen</h5>
                    <div class="mb-3">
                        <label for="source-project-id" class="form-label">ID del Proyecto Origen:</label>
                        <input type="text" id="source-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="source-dataset-id" class="form-label">ID del Dataset Origen:</label>
                        <input type="text" id="source-dataset-id" class="form-control" value="test">
                    </div>
                    <div class="mb-3">
                        <label for="source-table-id" class="form-label">ID de la Tabla Origen:</label>
                        <input type="text" id="source-table-id" class="form-control" value="rescates_user_202506">
                    </div>
                    <hr>
                    <h5>Destino</h5>
                    <div class="mb-3">
                        <label for="dest-project-id" class="form-label">ID del Proyecto Destino:</label>
                        <input type="text" id="dest-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dest-dataset-id" class="form-label">ID del Dataset Destino:</label>
                        <input type="text" id="dest-dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="dest-table-id" class="form-label">ID de la Tabla Destino:</label>
                        <input type="text" id="dest-table-id" class="form-control" value="ADAPTACIONES_RESCATES">
                    </div>
                    <hr>
                    <h5>Filtro</h5>
                    <div class="mb-3">
                        <label for="date-field" class="form-label">Campo de Fecha:</label>
                        <input type="text" id="date-field" class="form-control" value="FECHARRC">
                    </div>
                    <div class="mb-3">
                        <label for="date-value" class="form-label">Valor de Fecha:</label>
                        <input type="text" id="date-value" class="form-control" value="2025-06-30">
                    </div>
                `;
                break;
            case 'validate-null-values':
                formHtml = `
                     <div class="mb-3">
                        <label for="project-id" class="form-label">ID del Proyecto:</label>
                        <input type="text" id="project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dataset-id" class="form-label">ID del Dataset:</label>
                        <input type="text" id="dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="table-id" class="form-label">ID de la Tabla:</label>
                        <input type="text" id="table-id" class="form-control" value="ADAPTACIONES_RESCATES">
                    </div>
                    <hr>
                    <h5>Filtro</h5>
                    <div class="mb-3">
                        <label for="date-field" class="form-label">Campo de Fecha:</label>
                        <input type="text" id="date-field" class="form-control" value="FECHARRC">
                    </div>
                    <div class="mb-3">
                        <label for="date-value" class="form-label">Valor de Fecha:</label>
                        <input type="text" id="date-value" class="form-control" value="2025-06-30">
                    </div>
                `;
                break;
            case 'validate-duplicate-records':
                formHtml = `
                    <div class="mb-3">
                        <label for="project-id" class="form-label">ID del Proyecto:</label>
                        <input type="text" id="project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dataset-id" class="form-label">ID del Dataset:</label>
                        <input type="text" id="dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="table-id" class="form-label">ID de la Tabla:</label>
                        <input type="text" id="table-id" class="form-control" value="ADAPTACIONES_RESCATES">
                    </div>
                    <hr>
                     <h5>Filtro</h5>
                    <div class="mb-3">
                        <label for="date-field" class="form-label">Campo de Fecha:</label>
                        <input type="text" id="date-field" class="form-control" value="FECHARRC">
                    </div>
                    <div class="mb-3">
                        <label for="date-value" class="form-label">Valor de Fecha:</label>
                        <input type="text" id="date-value" class="form-control" value="2025-06-30">
                    </div>
                    <hr>
                    <h5>Detalle de Duplicados</h5>
                    <div class="mb-3">
                        <label for="group-by-field" class="form-label">Agrupar por Campo:</label>
                        <input type="text" id="group-by-field" class="form-control" value="pol_number">
                    </div>
                `;
                break;
            case 'validate-key-values':
                formHtml = `
                    <h5>Origen</h5>
                    <div class="mb-3">
                        <label for="source-project-id" class="form-label">ID del Proyecto Origen:</label>
                        <input type="text" id="source-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                     <div class="mb-3">
                        <label for="source-dataset-id" class="form-label">ID del Dataset Origen:</label>
                        <input type="text" id="source-dataset-id" class="form-control" value="test">
                    </div>
                    <div class="mb-3">
                        <label for="source-table-id" class="form-label">ID de la Tabla Origen:</label>
                        <input type="text" id="source-table-id" class="form-control" value="reporte_madre_reservas_vida_user_202506">
                    </div>
                    <hr>
                    <h5>Destino</h5>
                    <div class="mb-3">
                        <label for="dest-project-id" class="form-label">ID del Proyecto Destino:</label>
                        <input type="text" id="dest-project-id" class="form-control" value="iter-data-storage-pv-uat">
                    </div>
                    <div class="mb-3">
                        <label for="dest-dataset-id" class="form-label">ID del Dataset Destino:</label>
                        <input type="text" id="dest-dataset-id" class="form-control" value="tfd_lrc_local_vida">
                    </div>
                    <div class="mb-3">
                        <label for="dest-table-id" class="form-label">ID de la Tabla Destino:</label>
                        <input type="text" id="dest-table-id" class="form-control" value="REPORTE_MADRE_T">
                    </div>
                    <hr>
                    <h5>Configuración</h5>
                    <div class="mb-3">
                        <label for="key-field" class="form-label">Campo Llave:</label>
                        <input type="text" id="key-field" class="form-control" value="numeropoliza">
                    </div>
                    <div class="mb-3">
                        <label for="date-field" class="form-label">Campo de Fecha:</label>
                        <input type="text" id="date-field" class="form-control" value="FECHARRC">
                    </div>
                    <div class="mb-3">
                        <label for="date-value" class="form-label">Valor de Fecha:</label>
                        <input type="text" id="date-value" class="form-control" value="2025-06-30">
                    </div>
                `;
                break;
        }

        const fullHtml = `<h2 class="h4">${title}</h2><hr>${formHtml}<button id="generate-sql" class="btn btn-primary">Generar SQL</button>`;
        moduleContent.innerHTML = fullHtml;

        document.getElementById('generate-sql').addEventListener('click', () => {
            generateSql(moduleName);
        });
    }

   function generateSql(moduleName) {
        let sql = '';
        switch (moduleName) {
            case 'validate-table-existence':
                {
                    const projectId = document.getElementById('project-id').value;
                    const datasetId = document.getElementById('dataset-id').value;
                    const tableId = document.getElementById('table-id').value;
                    sql = `SELECT
project_id,
dataset_id,
table_id,
DATE(TIMESTAMP_MILLIS(creation_time)) AS creation_time
FROM \`${projectId}.${datasetId}.__TABLES__\`
WHERE table_id = '${tableId}';`;
                }
                break;
            case 'validate-column-headers':
                 {
                    const sourceProjectId = document.getElementById('source-project-id').value;
                    const sourceDatasetId = document.getElementById('source-dataset-id').value;
                    const sourceTableId = document.getElementById('source-table-id').value;
                    const destProjectId = document.getElementById('dest-project-id').value;
                    const destDatasetId = document.getElementById('dest-dataset-id').value;
                    const destTableId = document.getElementById('dest-table-id').value;
                    sql = `WITH
  origen AS (
    SELECT column_name, ordinal_position
    FROM \`${sourceProjectId}.${sourceDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
  WHERE table_name = '${sourceTableId}'
  ),
  destino AS (
    SELECT column_name, ordinal_position
    FROM \`${destProjectId}.${destDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
  WHERE table_name = '${destTableId}'
  )


SELECT
  COALESCE(o.column_name, d.column_name) AS columna,
  o.ordinal_position AS orden_origen,
  d.ordinal_position AS orden_destino,
  CASE
    WHEN o.column_name IS NOT NULL AND d.column_name IS NOT NULL THEN
      CASE
        WHEN o.ordinal_position = d.ordinal_position THEN 'Se encuentra en ambos y en el mismo orden'
        ELSE 'Se encuentra en ambos pero en distinto orden'
      END
WHEN o.column_name IS NOT NULL AND d.column_name IS NOT NULL THEN 'Se encuentra en ambos'
    WHEN o.column_name IS NOT NULL THEN 'Se encuentra solo en origen'
    WHEN d.column_name IS NOT NULL THEN 'Se encuentra solo en destino'
  END AS estado
FROM origen o
FULL OUTER JOIN destino d
  ON UPPER(o.column_name) = UPPER(d.column_name)
ORDER BY estado DESC, 3;`;
                }
                break;
            case 'validate-data-types':
                {
                    const sourceProjectId = document.getElementById('source-project-id').value;
                    const sourceDatasetId = document.getElementById('source-dataset-id').value;
                    const sourceTableId = document.getElementById('source-table-id').value;
                    const destProjectId = document.getElementById('dest-project-id').value;
                    const destDatasetId = document.getElementById('dest-dataset-id').value;
                    const destTableId = document.getElementById('dest-table-id').value;
                    sql = `WITH ORIGEN AS (
SELECT
  column_name,
  data_type
FROM \`${sourceProjectId}.${sourceDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
WHERE table_name IN ('${sourceTableId}')
ORDER BY column_name
), DESTINO AS (
SELECT
  column_name,
  data_type
FROM \`${destProjectId}.${destDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
WHERE table_name IN ('${destTableId}')
ORDER BY column_name
)
SELECT b.column_name,a.data_type Tipo_origen, b.data_type Tipo_destino, CASE
    WHEN a.data_type = b.data_type THEN 'IGUAL'
    ELSE 'DIFERENTE'
  END AS estado_tipo  from origen a right join destino b on upper(a.column_name) = upper(b.column_name) order by 4;`;
                }
                break;
            case 'validate-record-count':
                {
                    const sourceProjectId = document.getElementById('source-project-id').value;
                    const sourceDatasetId = document.getElementById('source-dataset-id').value;
                    const sourceTableId = document.getElementById('source-table-id').value;
                    const destProjectId = document.getElementById('dest-project-id').value;
                    const destDatasetId = document.getElementById('dest-dataset-id').value;
                    const destTableId = document.getElementById('dest-table-id').value;
                    const dateField = document.getElementById('date-field').value;
                    const dateValue = document.getElementById('date-value').value;
                    sql = `SELECT
  'Origen' tabla,
  COUNT(1) cantidad
FROM
  \`${sourceProjectId}.${sourceDatasetId}.${sourceTableId}\`
WHERE ${dateField} = '${dateValue}'
UNION ALL
SELECT
  'Destino',
  COUNT(1)
FROM
  \`${destProjectId}.${destDatasetId}.${destTableId}\`
WHERE ${dateField} = '${dateValue}';`;
                }
                break;
            case 'validate-null-values':
                {
                    const projectId = document.getElementById('project-id').value;
                    const datasetId = document.getElementById('dataset-id').value;
                    const tableId = document.getElementById('table-id').value;
                    const dateField = document.getElementById('date-field').value;
                    const dateValue = document.getElementById('date-value').value;
                    sql = `/*--PASO 1: COPIAR Y EJECUTAR EL RESULTADO--*/
SELECT
CONCAT(
    'SELECT column_name AS nombre_columna, null_count AS cantidad_nulos FROM (SELECT ',
    STRING_AGG(CASE
            WHEN data_type = 'STRING' THEN FORMAT('COUNTIF(%s IS NULL OR %s = \\"\\") AS %s', column_name, column_name, column_name)
            ELSE FORMAT('COUNTIF(%s IS NULL) AS %s', column_name, column_name) END , ', '),
    ' FROM \`', MAX(table_catalog), '.', MAX(table_schema), '.', MAX(table_name), '\` WHERE ${dateField} = \\'${dateValue}\\' ) UNPIVOT(null_count FOR column_name IN ( ',
    STRING_AGG(FORMAT('\`%s\`', column_name), ', '),
    ' ) ) order by 2 desc;'
  ) AS query_optimizado
FROM
  \`${projectId}.${datasetId}.INFORMATION_SCHEMA.COLUMNS\`
WHERE table_name = '${tableId}';

/*--VALIDACION DE NULOS (PEGAR RESULTADO PASO 1)--*/`;
                }
                break;
            case 'validate-duplicate-records':
                {
                    const projectId = document.getElementById('project-id').value;
                    const datasetId = document.getElementById('dataset-id').value;
                    const tableId = document.getElementById('table-id').value;
                    const dateField = document.getElementById('date-field').value;
                    const dateValue = document.getElementById('date-value').value;
                    const groupByField = document.getElementById('group-by-field').value;
                    sql = `/*--CONTEO GENERAL DE DUPLICADOS--*/
SELECT
  metric_name AS tipo_metrica,
  metric_value AS valor
FROM (
  SELECT
    COUNT(*) AS total_filas,
    COUNT(DISTINCT TO_JSON_STRING(t)) AS filas_unicas,
    COUNT(*) - COUNT(DISTINCT TO_JSON_STRING(t)) AS duplicados
  FROM
    \`${projectId}.${datasetId}.${tableId}\` t
WHERE ${dateField} = '${dateValue}'
)
UNPIVOT(
  metric_value FOR metric_name IN (total_filas, filas_unicas, duplicados)
)

UNION ALL

SELECT
  'porcentaje_duplicados' AS tipo_metrica,
  ROUND(
    (COUNT(*) - COUNT(DISTINCT TO_JSON_STRING(t))) / COUNT(*) * 100,
    2
  ) AS valor
FROM
  \`${projectId}.${datasetId}.${tableId}\` t
WHERE ${dateField} = '${dateValue}';

/*--SI ES QUE EXISTE DUPLICADO--*/
SELECT
  ${groupByField} ,
  COUNT(*) AS cantidad_duplicados
FROM \`${projectId}.${datasetId}.${tableId}\` t
WHERE ${dateField} = '${dateValue}'
GROUP BY ${groupByField}
HAVING COUNT(*) > 1
ORDER BY cantidad_duplicados DESC;`;
                }
                break;
            case 'validate-key-values':
                {
                    const sourceProjectId = document.getElementById('source-project-id').value;
                    const sourceDatasetId = document.getElementById('source-dataset-id').value;
                    const sourceTableId = document.getElementById('source-table-id').value;
                    const destProjectId = document.getElementById('dest-project-id').value;
                    const destDatasetId = document.getElementById('dest-dataset-id').value;
                    const destTableId = document.getElementById('dest-table-id').value;
                    const keyField = document.getElementById('key-field').value;
                    const dateField = document.getElementById('date-field').value;
                    const dateValue = document.getElementById('date-value').value;
                    sql = `/*--QUERY INICIAL (EJECUTAR PARA GENERAR BLOQUE)--*/
WITH ORIGEN AS (
  SELECT column_name
  FROM \`${sourceProjectId}.${sourceDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
  WHERE table_name = '${sourceTableId}'
),
DESTINO AS (
  SELECT column_name
  FROM \`${destProjectId}.${destDatasetId}.INFORMATION_SCHEMA.COLUMNS\`
  WHERE table_name = '${destTableId}'
)
SELECT
  STRING_AGG(
    CONCAT(
      'A.', a.column_name, ' AS valor_origen_', a.column_name, ', ',
      'B.', b.column_name, ' AS valor_destino_', b.column_name, ', ',
      'CASE WHEN A.', a.column_name, ' IS NULL AND B.', b.column_name, ' IS NULL THEN \\'IGUAL\\' ',
      'WHEN UPPER(TRIM(CAST(A.', a.column_name, ' AS STRING))) = UPPER(TRIM(CAST(B.', a.column_name, ' AS STRING))) THEN \\'IGUAL\\' ',
      'ELSE \\'DIFERENTE\\' END AS estado_', a.column_name
    ),
    ', '
  ) AS bloque
FROM ORIGEN a
JOIN DESTINO b ON upper(a.column_name) = upper(b.column_name);


/*--QUERY FINAL--*/
WITH
  origen AS (
    SELECT * FROM \`${sourceProjectId}.${sourceDatasetId}.${sourceTableId}\`
WHERE ${dateField} = '${dateValue}'
  ),
  destino AS (
    SELECT * FROM \`${destProjectId}.${destDatasetId}.${destTableId}\`
WHERE ${dateField} = '${dateValue}'
  )
SELECT DISTINCT
COALESCE(CAST(A.${keyField} AS STRING), CAST(B.${keyField} AS STRING)) AS ${keyField},
  /*-- Pega aquí el bloque generado dinámicamente --*/

FROM origen A
FULL OUTER JOIN destino B
  ON CAST(A.${keyField} AS STRING) = CAST(B.${keyField} AS STRING)
ORDER BY 1;`;
                }
                break;
        }
        sqlTextarea.value = sql;
    }
});
