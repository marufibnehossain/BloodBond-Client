import districtData from "../data/districts.json";
import upazilaData from "../data/upazilas.json";
import type { District, Upazila } from "../types/location";

export const districts: District[] = [...districtData].sort((a, b) => a.name.localeCompare(b.name));
export const upazilas: Upazila[] = [...upazilaData].sort((a, b) => a.name.localeCompare(b.name));

export const getUpazilasByDistrict = (districtId: string): Upazila[] => {
    return upazilas.filter(upazila => upazila.district_id === districtId);
};

export const getDistrictName = (districtId: string): string => {
    return districts.find(district => district.id === districtId)?.name ?? "";
};

export const getUpazilaName = (upazilaId: string): string => {
    return upazilas.find(upazila => upazila.id === upazilaId)?.name ?? "";
};

export const isValidLocation = (districtId: string, upazilaId: string): boolean => {
    return districts.some(district => district.id === districtId) && upazilas.some(upazila => upazila.id === upazilaId && upazila.district_id === districtId);
};