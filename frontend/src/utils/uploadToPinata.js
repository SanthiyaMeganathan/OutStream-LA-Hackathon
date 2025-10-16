// src/utils/uploadToPinata.js
export async function uploadToPinata(file, title, description) {
  if (!file) throw new Error("No file provided");

  const url = "https://api.pinata.cloud/pinning/pinFileToIPFS";
  const formData = new FormData();
  formData.append("file", file);
  
  // Add metadata
  const metadata = JSON.stringify({
    name: title,
    keyvalues: {
      description: description || "",
      filename: file.name,
      filetype: file.type
    }
  });
  formData.append("pinataMetadata", metadata);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        // ✅ Use Vite-friendly environment variable
        Authorization: `Bearer ${import.meta.env.VITE_PINATA_JWT}`,
      },
      body: formData
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Pinata upload failed: ${errorText}`);
    }

    const data = await res.json();
    console.log("Pinata response:", data);

    // Returns IPFS URL
    return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
  } catch (error) {
    console.error("Error uploading to Pinata:", error);
    throw error;
  }
}
