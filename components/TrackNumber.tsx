import React from 'react'

const TrackNumber = async ({TrackNumber}: { TrackNumber: string })  => {
  const res = await fetch(
    `https://apilayer.net/api/validate?access_key=c26f9a6192bdff3749c0cba07e862511&number=${TrackNumber}`
    );
  const data = await res.json();
  console.log(data);

  return (
    <div className="mt-6 p-4 border rounded-lg bg-white">
      <p>
        <strong>Phone Number:</strong> {data.number}
      </p>

      <p>
        <strong>Country:</strong> {data.country_name}
      </p>

      <p>
        <strong>Location:</strong> {data.location}
      </p>  

      <p>
        <strong>Carrier:</strong> {data.carrier}
      </p>

      <p>
        <strong>Line Type:</strong> {data.line_type}
      </p>

      <p>
        <strong>Valid:</strong> {data.valid ? "Yes" : "No"}
      </p>
    </div>
  )
}

export default TrackNumber