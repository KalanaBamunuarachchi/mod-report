export type BaseFieldProps = {
    label?: string;
    required?: boolean;
    helperText?: string;
    error?: string;
};

export interface ReportForm {
    modName: string;
    modVersion: string;
    modLoader: string;
    loaderVersion: string;
    minecraftVersion: string;
    modList: string;

    operatingSystem: string;
    javaVersion: string;
    ram: string;

    occursOn: string;

    issueTitle: string;
    description: string;

    logContent: string;
}

export type SelectOption = {
    label: string;
    value: string;
};