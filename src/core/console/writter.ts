import chalk from "chalk";


export class ColorWritter {
    static blue = chalk.blue;
    static green = chalk.green;
    static red = chalk.red;
    static yellow = chalk.yellow;
    static magenta = chalk.magenta;
    static cyan = chalk.cyan;
    static white = chalk.white;
    static gray = chalk.gray;
}


type Align = "left" | "right" | "center";

interface ColumnConfig {
    width?: number;                             // fixed width
    align?: Align;                              // alignment
    color?: (text: string) => string;           // color function
}

export class TableWritter {

    private static pad(text: string, width: number, align: Align = "left") {
        if (text.length >= width) return text;

        const space = width - text.length;
        switch (align) {
            case "right":
                return " ".repeat(space) + text;
            case "center":
                const left = Math.floor(space / 2);
                const right = space - left;
                return " ".repeat(left) + text + " ".repeat(right);
            default:
                return text + " ".repeat(space);
        }
    }

    private static computeWidths(headers: string[], rows: string[][], configs: ColumnConfig[]) {
        return headers.map((header, i) => {
            if (configs[i]?.width) return configs[i].width!;
            return Math.max(
                header.length,
                ...rows.map(r => r[i]?.length ?? 0) // I FUCKING LOVE TS SYNTAX!
            );
        });
    }

    static writeSeparator(widths: number[]) {
        console.log(
            widths.map(w => "-".repeat(w)).join("-+-")
        );
    }

    static writeRow(
        columns: string[],
        widths: number[],
        configs: ColumnConfig[] = []
    ) {
        const row = columns.map((col, i) => {
            const cfg = configs[i] ?? {};
            const padded = this.pad(col, widths[i], cfg.align);
            return cfg.color ? cfg.color(padded) : padded;
        }).join(" | ");

        console.log(row);
    }

    static writeTable(
        headers: string[],
        rows: string[][],
        configs: ColumnConfig[] = []
    ) {
        if (!headers.length) {
            throw new Error("TableWritter: headers cannot be empty");
        }

        const widths = this.computeWidths(headers, rows, configs);

        this.writeRow(headers, widths, configs);
        this.writeSeparator(widths);

        rows.forEach(row => {
            this.writeRow(row, widths, configs);
        });
    }
}


export class ListWritter {

    static writeNumbered(items: string[], color?: (text: string) => string) {
        items.forEach((item, i) => {
            const line = `${i + 1}. ${item}`;
            console.log(color ? color(line) : line);
        });
    }

    static writeBullet(items: string[], color?: (text: string) => string) {
        items.forEach(item => {
            const line = `• ${item}`;
            console.log(color ? color(line) : line);
        });
    }
}

