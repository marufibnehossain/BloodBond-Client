import { readFileSync, writeFileSync } from "node:fs";

const readRecords = (file, tableName) => {
    const content = JSON.parse(readFileSync(file, "utf8"));
    const records = content.find(item => item.type === "table" && item.name === tableName)?.data ?? content;
    if (!Array.isArray(records) || !records.length) throw new Error(`Invalid dataset: ${tableName}`);
    return records;
};

const districts = readRecords("src/data/districts.json", "districts").map(item => ({
    id: String(item.id),
    name: item.name
}));

const upazilas = readRecords("src/data/upazilas.json", "upazilas").map(item => ({
    id: String(item.id),
    district_id: String(item.district_id),
    name: item.name
}));

const districtIds = new Set(districts.map(item => item.id));
const upazilaIds = new Set(upazilas.map(item => item.id));

if (districts.length !== 64 || districtIds.size !== districts.length || upazilaIds.size !== upazilas.length || districts.some(item => !/^\d+$/.test(item.id) || !item.name) || upazilas.some(item => !/^\d+$/.test(item.id) || !item.name || !districtIds.has(item.district_id))) {
    throw new Error("Location dataset validation failed.");
}

writeFileSync("src/data/districts.json", JSON.stringify(districts, null, 4));
writeFileSync("src/data/upazilas.json", JSON.stringify(upazilas, null, 4));

console.log(`Districts: ${districts.length}`);
console.log(`Upazilas: ${upazilas.length}`);
console.log("Location datasets prepared successfully.");