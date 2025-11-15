import React, { useEffect, useState } from "react";
import api from "../api/axios"; 
function Logo() {
  const [logoUrl, setLogoUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchLogo = async () => {
    try {
      const res = await api.get("/api/logo/");
      const data = res.data;

      if (data.logo) {
        const url = data.updated_at ? `${data.logo}?v=${Date.parse(data.updated_at)}` : data.logo;
        setLogoUrl(url);
      } else {
        setLogoUrl(null);
      }
    } catch (err) {
      console.error("Ошибка при получении лого:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogo();
    const id = setInterval(fetchLogo, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  if (loading) return <div style={{width:120, height:40}}>Loading...</div>;
  if (!logoUrl) return <div style={{width:120, height:40}}>DoesNotExist</div>;

  return (
    <img
      src={logoUrl}
      alt="Site logo"
      style={{
        maxWidth: "100%",
        height: "auto",
        display: "block",
        objectFit: "contain"
      }}
    />
  );
}

export default Logo;
