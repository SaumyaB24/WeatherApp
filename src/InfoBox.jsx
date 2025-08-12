import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css'
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
export default function Infobox({info}){
    const HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const COLD_URL = "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2ludGVyfGVufDB8fDB8fHwy"
    const RAIN_URL = "https://images.unsplash.com/photo-1513172128806-2d00531a9f20?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    return(
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity > 80 ? RAIN_URL : (info.temp > 15 ? HOT_URL : COLD_URL)}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city} {
                    info.humidity > 80 
                    ? <ThunderstormIcon/> 
                    : (info.temp > 15 
                    ? <SunnyIcon/> 
                    : <AcUnitIcon/>)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <div>Temprature = {info.temp}&deg;C</div>
                        <div>Humidity = {info.humidity}</div>
                        <div>Maximum Temprature = {info.tempMax}&deg;C</div>
                        <div>Minimum Temprature = {info.tempMin}&deg;C</div>
                        <div>The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</div>
                    </Typography>
                </CardContent>
            </Card>
            </div>
        </div>
    )
}