import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";

import { CharacterCard } from "../components/CharacterCard";
import { PlanetCard } from "../components/PlanetCard";
import { VehicleCard } from "../components/VehicleCard";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer();

	useEffect(() => {

		fetch("https://www.swapi.tech/api/people")
			.then(response => response.json())
			.then(data =>
				dispatch({
					type: "set_people",
					payload: data.results
				})
			);

		fetch("https://www.swapi.tech/api/planets")
			.then(response => response.json())
			.then(data =>
				dispatch({
					type: "set_planets",
					payload: data.results
				})
			);

		fetch("https://www.swapi.tech/api/vehicles")
			.then(response => response.json())
			.then(data =>
				dispatch({
					type: "set_vehicles",
					payload: data.results
				})
			);

	}, []);

	return (

		<div className="container mt-4">

			<h2 className="text-danger mb-3">
				Characters
			</h2>

			<div
				className="d-flex overflow-auto mb-5"
			>

				{
					store.people.map(character => (

						<CharacterCard
							key={character.uid}
							character={character}
						/>

					))
				}

			</div>

			<h2 className="text-danger mb-3">
				Planets
			</h2>

			<div
				className="d-flex overflow-auto mb-5"
			>

				{
					store.planets.map(planet => (

						<PlanetCard
							key={planet.uid}
							planet={planet}
						/>

					))
				}

			</div>

			<h2 className="text-danger mb-3">
				Vehicles
			</h2>

			<div
				className="d-flex overflow-auto mb-5"
			>

				{
					store.vehicles.map(vehicle => (

						<VehicleCard
							key={vehicle.uid}
							vehicle={vehicle}
						/>

					))
				}

			</div>

		</div>
	);
};