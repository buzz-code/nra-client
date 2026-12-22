import { useCallback, useRef } from 'react';
import { Button } from 'react-admin';
import UploadIcon from '@mui/icons-material/FileUpload';
import { ExcelImportInput } from './ExcelImportInput';
import { ImportFieldsInfo } from './ImportFieldsInfo';
import { useIsReadOnly } from '@shared/utils/readOnlyUtil';

export const ImportButton = ({ fields, handleDataParse, xlsxOptions, resource, update = false, ...props }) => {
    const fileSelector = useRef();
    const isReadOnly = useIsReadOnly();
    const buttonLabel = update ? 'ra.action.update' : 'ra.action.import';

    const handleFileSelect = useCallback((e) => {
        e.preventDefault();
        fileSelector.current?.click();
    }, []);

    if (isReadOnly) return null;

    return <>
        <Button onClick={handleFileSelect} label={buttonLabel} startIcon={<UploadIcon />} {...props} />
        {resource && <ImportFieldsInfo resource={resource} fields={fields} />}
        <ExcelImportInput ref={fileSelector} fields={fields} onDataParsed={handleDataParse} xlsxOptions={xlsxOptions} />
    </>
}