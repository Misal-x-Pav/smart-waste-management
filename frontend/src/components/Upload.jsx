import { useState } from "react";
import axios from "axios";

function Upload({ setResult }) {
    const [file, setFile] = useState(null);

    const uploadImage = async () => {
        if (!file) {
            alert("Please select an image");
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        try {
            const res = await axios.post(
                "http://127.0.0.1:5000/predict",
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            setResult(res.data.prediction);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <button onClick={uploadImage}>
                Analyze Waste
            </button>
        </div>
    );
}

export default Upload;