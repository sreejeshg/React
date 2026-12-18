import { useEffect, useState } from "react";

const vehicles = [
  {
    code: "HYUNDAI_CRETA",
    label: "Hyundai Creta",
  },
  {
    code: "HONDA_CITY",
    label: "Honda City",
  },
  {
    code: "RE_CLASSIC_350",
    label: "Royal Enfield",
  },
  {
    code: "KIA_SELTOS",
    label: "Kia Seltos",
  }
];

export default function LubricantTabs() {
  const [selectedVehicle, setSelectedVehicle] =
    useState("HYUNDAI_CRETA");

  const [lubricants, setLubricants] = useState([]);

  useEffect(() => {
    async function loadLubricants() {
        const response = await fetch(
            `/graphql/execute.json/BPCL/vehicle-compatible-lubricants;vehicleCode=${selectedVehicle}`
          );

          const data = await response.json();
      const items =
        data?.data?.vehicleList?.items?.[0]
          ?.compatibleLubricants || [];

      setLubricants(items);
    }

    loadLubricants();
  }, [selectedVehicle]);

  return (
    <div>
      {/* Tabs */}

      <div className="tabs">
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.code}
            onClick={() =>
              setSelectedVehicle(vehicle.code)
            }
          >
            {vehicle.label}
          </button>
        ))}
      </div>

      {/* Lubricants */}

      <div className="lubricants">
        {lubricants.map((lubricant) => (
          <div
            key={lubricant.lubricantCode}
            className="card"
          >
            <img
              src={lubricant.image?._dynamicUrl}
              alt={lubricant.lubricantName}
            />

            <h3>
              {lubricant.lubricantName}
            </h3>

            <p>
              Grade: {lubricant.grade}
            </p>

            <p>
              Viscosity: {lubricant.viscosity}
            </p>

            <p>
              {lubricant.description?.plaintext}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}