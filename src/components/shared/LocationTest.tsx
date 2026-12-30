"use client";

import { useState } from "react";
import { districts, getUpazilasByDistrict, getDistrictName, getUpazilaName, isValidLocation } from "../../lib/locations";

export default function LocationTest() {
    const [district, setDistrict] = useState("");
    const [upazila, setUpazila] = useState("");
    const filteredUpazilas = getUpazilasByDistrict(district);

    return (
        <div className="space-y-4 rounded-xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Location Dataset Test</h2>
            <p className="text-sm text-muted-foreground">Total districts: {districts.length}</p>
            <div className="space-y-2">
                <label htmlFor="test-district" className="text-sm font-medium">District</label>
                <select id="test-district" className="w-full rounded-lg border bg-background p-3" value={district} onChange={event => {
                    setDistrict(event.target.value);
                    setUpazila("");
                }}>
                    <option value="">Select district</option>
                    {districts.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
            </div>
            <div className="space-y-2">
                <label htmlFor="test-upazila" className="text-sm font-medium">Upazila</label>
                <select id="test-upazila" className="w-full rounded-lg border bg-background p-3" value={upazila} disabled={!district} onChange={event => setUpazila(event.target.value)}>
                    <option value="">Select upazila</option>
                    {filteredUpazilas.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
            </div>
            <p className="text-sm">Available upazilas: {filteredUpazilas.length}</p>
            <p className="text-sm">District ID: {district || "Not selected"}</p>
            <p className="text-sm">Upazila ID: {upazila || "Not selected"}</p>
            {district && upazila && (
                <div className="space-y-1 text-sm">
                    <p>Location: {getUpazilaName(upazila)}, {getDistrictName(district)}</p>
                    <p className={isValidLocation(district, upazila) ? "text-success" : "text-destructive"}>{isValidLocation(district, upazila) ? "Valid location" : "Invalid location"}</p>
                </div>
            )}
        </div>
    );
}