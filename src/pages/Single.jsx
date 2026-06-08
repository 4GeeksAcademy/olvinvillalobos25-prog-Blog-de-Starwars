import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import characterImage from "../assets/img/luke.jpg";
import planetImage from "../assets/img/tatooine.jpg";
import vehicleImage from "../assets/img/xwing.jpg";

export const Single = () => {

	const { type, id } = useParams();

	const [details, setDetails] = useState(null);

	useEffect(() => {

		fetch(`https://www.swapi.tech/api/${type}/${id}`)
			.then(response => response.json())
			.then(data => {
				setDetails(data.result.properties);
			})
			.catch(error => console.log(error));

	}, [type, id]);

	if (!details) {
		return (
			<div className="container text-center mt-5">
				<h2 className="text-warning">Loading...</h2>
			</div>
		);
	}

let imageUrl = characterImage;

  if (type === "planets") {
    imageUrl = planetImage;
  }

  if (type === "vehicles") {
    imageUrl = vehicleImage;
  }

	return (

		<div className="container py-5">

			{/* Imagen + Descripción */}
			<div className="row mb-5">

				<div className="col-md-6">

					<img
						src={imageUrl}
						alt={details.name}
						className="img-fluid rounded"
						
					/>

				</div>

				<div className="col-md-6 text-center">

					<h1 className="display-4">
						{details.name}
					</h1>

					<p className="lead mt-4">

						This character belongs to the Star Wars universe.
						The information displayed here comes directly from
						the Star Wars API (SWAPI) and includes detailed
						attributes about the selected entity.

					</p>

				</div>

			</div>

			{/* Línea roja estilo demo */}
			<hr className="border border-danger border-2 opacity-100" />

			{/* Tabla inferior estilo 4Geeks */}
			<div className="row text-danger text-center mt-4">

				<div className="col">
					<h5>Name</h5>
					<p>{details.name || "Unknown"}</p>
				</div>

				<div className="col">
					<h5>Gender</h5>
					<p>{details.gender || "Unknown"}</p>
				</div>

				<div className="col">
					<h5>Hair Color</h5>
					<p>{details.hair_color || "Unknown"}</p>
				</div>

				<div className="col">
					<h5>Eye Color</h5>
					<p>{details.eye_color || "Unknown"}</p>
				</div>

				<div className="col">
					<h5>Birth Year</h5>
					<p>{details.birth_year || "Unknown"}</p>
				</div>

			</div>

			<div className="mt-5">

				<Link
					to="/"
					className="btn btn-warning"
				>
					← Back Home
				</Link>

			</div>

		</div>

	);
};