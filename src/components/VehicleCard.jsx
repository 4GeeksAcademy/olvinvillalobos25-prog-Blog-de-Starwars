import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import vehicleImage from "../assets/img/xwing.jpg";

export const VehicleCard = ({ vehicle }) => {

	const { dispatch } = useGlobalReducer();

	const [details, setDetails] = useState(null);

	useEffect(() => {

		fetch(vehicle.url)
			.then((response) => response.json())
			.then((data) => {
				setDetails(data.result.properties);
			})
			.catch((error) => console.log(error));

	}, [vehicle.url]);

	const imageUrl = vehicleImage;
	
	return (

		<div
			className="card me-4"
			style={{
				minWidth: "400px"
			}}
		>

			<img
				src={imageUrl}
				alt={vehicle.name}
				className="card-img-top"
				style={{
					height: "200px",
					objectFit: "cover"
				}}
				onError={(e) => {
					e.target.src =
						"https://starwars-visualguide.com/assets/img/big-placeholder.jpg";
				}}
			/>

			<div className="card-body">

				<h4>{vehicle.name}</h4>

				<p>

					<strong>Model:</strong>{" "}
					{details?.model || "Unknown"}

					<br />

					<strong>Vehicle Class:</strong>{" "}
					{details?.vehicle_class || "Unknown"}

					<br />

					<strong>Passengers:</strong>{" "}
					{details?.passengers || "Unknown"}

				</p>

				<div className="d-flex justify-content-between">

					<Link
						to={`/single/vehicles/${vehicle.uid}`}
						className="btn btn-outline-primary"
					>
						Learn More
					</Link>

					<button
						type="button"
						className="btn btn-outline-warning"
						onClick={() =>
							dispatch({
								type: "add_favorite",
								payload: vehicle.name
							})
						}
					>
						<i className="fa-solid fa-heart"></i>
					</button>

				</div>

			</div>

		</div>
	);
};