import { Box, useTheme } from "@mui/material"
import { chartComponentEnum } from "./utils/chartComponentEnum"

const CustomChart = ({type, ...props}) => {
    const theme = useTheme()
    const ChartComponent = chartComponentEnum[type]
    return (
        <Box height={"100%"}>
            <ChartComponent {...props} theme={{
                axis: {
                    domain: {
                        line: {
                            stroke: theme.palette.grey[100],
                        },
                    },
                    legend: {
                        text: {
                            fill: theme.palette.grey[100],
                        },
                    },
                    ticks: {
                        line: {
                            stroke: theme.palette.grey[100],
                            strokeWidth: 1,
                        },
                        text: {
                            fill: theme.palette.grey[100],
                        },
                    },
                },
                legends: {
                    text: {
                        fill: theme.palette.grey[100],
                    },
                },
                tooltip: {
                    container: {
                        color: theme.palette.grey[500],
                    },
                },
            }}/>
    </Box>
    )
}

export default CustomChart