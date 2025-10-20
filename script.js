document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');
    const moduleContent = document.getElementById('module-content');
    const sqlTextarea = document.getElementById('sql-textarea');
    const copyButton = document.getElementById('copy-button');

    // Cargar el primer módulo por defecto
    loadModule('validate-table-existence');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const moduleName = event.target.getAttribute('data-module');
            loadModule(moduleName);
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

        switch (moduleName) {
            case 'validate-table-existence':
                formHtml = `
                    <h2>Validar existencia de tabla</h2>
                    <label for="project-id">ID del Proyecto:</label>
                    <input type="text" id="project-id" value="iter-data-storage-pv">
                    <label for="dataset-id">ID del Dataset:</label>
                    <input type="text" id="dataset-id" value="raw_acsele">
                    <label for="table-id">ID de la Tabla:</label>
                    <input type="text" id="table-id" value="interseguror-mir_tecnica_vida_digital_reservas">
                `;
                break;
            case 'validate-column-headers':
                formHtml = `
                    <h2>Validar cabeceras de columnas</h2>
                    <label for="source-project-id">ID del Proyecto Origen:</label>
                    <input type="text" id="source-project-id" value="iter-data-storage-pv-uat">
                    <label for="source-dataset-id">ID del Dataset Origen:</label>
                    <input type="text" id="source-dataset-id" value="test">
                    <label for="source-table-id">ID de la Tabla Origen:</label>
                    <input type="text" id="source-table-id" value="base_consolidada_user_202506">
                    <hr>
                    <label for="dest-project-id">ID del Proyecto Destino:</label>
                    <input type="text" id="dest-project-id" value="iter-data-storage-pv-uat">
                    <label for="dest-dataset-id">ID del Dataset Destino:</label>
                    <input type="text" id="dest-dataset-id" value="tfd_lrc_local_vida">
                    <label for="dest-table-id">ID de la Tabla Destino:</label>
                    <input type="text" id="dest-table-id" value="REPORTES_BASE_CONSOLIDADA">
                `;
                break;
            case 'validate-data-types':
                formHtml = `
                    <h2>Validar tipos de datos</h2>
                    <label for="source-project-id">ID del Proyecto Origen:</label>
                    <input type="text" id="source-project-id" value="iter-data-storage-pv-uat">
                    <label for="source-dataset-id">ID del Dataset Origen:</label>
                    <input type="text" id="source-dataset-id" value="test">
                    <label for="source-table-id">ID de la Tabla Origen:</label>
                    <input type="text" id="source-table-id" value="rescates_user_202506">
                    <hr>
                    <label for="dest-project-id">ID del Proyecto Destino:</label>
                    <input type="text" id="dest-project-id" value="iter-data-storage-pv-uat">
                    <label for="dest-dataset-id">ID del Dataset Destino:</label>
                    <input type="text" id="dest-dataset-id" value="tfd_lrc_local_vida">
                    <label for="dest-table-id">ID de la Tabla Destino:</label>
                    <input type="text" id="dest-table-id" value="ADAPTACIONES_RESCATES">
                `;
                break;
            case 'validate-record-count':
                formHtml = `
                    <h2>Validar conteo de registros</h2>
                    <label for="source-project-id">ID del Proyecto Origen:</label>
                    <input type="text" id="source-project-id" value="iter-data-storage-pv-uat">
                    <label for="source-dataset-id">ID del Dataset Origen:</label>
                    <input type="text" id="source-dataset-id" value="test">
                    <label for="source-table-id">ID de la Tabla Origen:</label>
                    <input type="text" id="source-table-id" value="rescates_user_202506">
                    <hr>
                    <label for="dest-project-id">ID del Proyecto Destino:</label>
                    <input type="text" id="dest-project-id" value="iter-data-storage-pv-uat">
                    <label for="dest-dataset-id">ID del Dataset Destino:</label>
                    <input type="text" id="dest-dataset-id" value="tfd_lrc_local_vida">
                    <label for="dest-table-id">ID de la Tabla Destino:</label>
                    <input type="text" id="dest-table-id" value="ADAPTACIONES_RESCATES">
                    <hr>
                    <label for="date-field">Campo de Fecha:</label>
                    <input type="text" id="date-field" value="FECHARRC">
                    <label for="date-value">Valor de Fecha:</label>
                    <input type="text" id="date-value" value="2025-06-30">
                `;
                break;
            case 'validate-null-values':
                formHtml = `
                    <h2>Validar valores nulos</h2>
                    <label for="project-id">ID del Proyecto:</label>
                    <input type="text" id="project-id" value="iter-data-storage-pv-uat">
                    <label for="dataset-id">ID del Dataset:</label>
                    <input type="text" id="dataset-id" value="tfd_lrc_local_vida">
                    <label for="table-id">ID de la Tabla:</label>
                    <input type="text" id="table-id" value="ADAPTACIONES_RESCATES">
                    <label for="date-field">Campo de Fecha:</label>
                    <input type="text" id="date-field" value="FECHARRC">
                    <label for="date-value">Valor de Fecha:</label>
                    <input type="text" id="date-value" value="2025-06-30">
                `;
                break;
            case 'validate-duplicate-records':
                formHtml = `
                    <h2>Validar registros duplicados</h2>
                    <label for="project-id">ID del Proyecto:</label>
                    <input type="text" id="project-id" value="iter-data-storage-pv-uat">
                    <label for="dataset-id">ID del Dataset:</label>
                    <input type="text" id="dataset-id" value="tfd_lrc_local_vida">
                    <label for="table-id">ID de la Tabla:</label>
                    <input type="text" id="table-id" value="ADAPTACIONES_RESCATES">
                    <label for="date-field">Campo de Fecha:</label>
                    <input type="text" id="date-field" value="FECHARRC">
                    <label for="date-value">Valor de Fecha:</label>
                    <input type="text" id="date-value" value="2025-06-30">
                    <label for="group-by-field">Agrupar por Campo (para chequeo detallado):</label>
                    <input type="text" id="group-by-field" value="pol_number">
                `;
                break;
            case 'validate-key-values':
                formHtml = `
                    <h2>Validar valores de llave</h2>
                    <label for="source-project-id">ID del Proyecto Origen:</label>
                    <input type="text" id="source-project-id" value="iter-data-storage-pv-uat">
                    <label for="source-dataset-id">ID del Dataset Origen:</label>
                    <input type="text" id="source-dataset-id" value="test">
                    <label for="source-table-id">ID de la Tabla Origen:</label>
                    <input type="text" id="source-table-id" value="reporte_madre_reservas_vida_user_202506">
                    <hr>
                    <label for="dest-project-id">ID del Proyecto Destino:</label>
                    <input type="text" id="dest-project-id" value="iter-data-storage-pv-uat">
                    <label for="dest-dataset-id">ID del Dataset Destino:</label>
                    <input type="text" id="dest-dataset-id" value="tfd_lrc_local_vida">
                    <label for="dest-table-id">ID de la Tabla Destino:</label>
                    <input type="text" id="dest-table-id" value="REPORTE_MADRE_T">
                    <hr>
                    <label for="key-field">Campo Llave:</label>
                    <input type="text" id="key-field" value="numeropoliza">
                    <label for="date-field">Campo de Fecha:</label>
                    <input type="text" id="date-field" value="FECHARRC">
                    <label for="date-value">Valor de Fecha:</label>
                    <input type="text" id="date-value" value="2025-06-30">
                `;
                break;
        }

        moduleContent.innerHTML = formHtml + '<button id="generate-sql">Generar SQL</button>';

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
