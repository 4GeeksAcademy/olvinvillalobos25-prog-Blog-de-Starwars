import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import planetImage from "../assets/img/tatooine.jpg";

export const PlanetCard = ({ planet }) => {

	const { dispatch } = useGlobalReducer();

	const [details, setDetails] = useState(null);

	useEffect(() => {

		fetch(planet.url)
			.then((response) => response.json())
			.then((data) => {
				setDetails(data.result.properties);
			})
			.catch((error) => console.log(error));

	}, [planet.url]);

	const imageUrl = planetImage;

	return (

		<div
			className="card me-4"
			style={{
				minWidth: "400px"
			}}
		>

			<img
				src={imageUrl}
				alt={planet.name}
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

				<h4>{planet.name}</h4>

				<p>

					<strong>Population:</strong>{" "}
					{details?.population || "Unknown"}

					<br />

					<strong>Climate:</strong>{" "}
					{details?.climate || "Unknown"}

					<br />

					<strong>Terrain:</strong>{" "}
					{details?.terrain || "Unknown"}

				</p>

				<div className="d-flex justify-content-between">

					<Link
						to={`/single/planets/${planet.uid}`}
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
								payload: planet.name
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