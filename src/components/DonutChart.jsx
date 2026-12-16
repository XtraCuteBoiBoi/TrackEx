import { Chart, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'


Chart.register(ArcElement, Tooltip, Legend)

const DonutChart = ({ data, firstRowText, secondRowText }) => {

    const centerTextPlugin = {
        id: 'centerText',
        beforeDatasetsDraw(chart) {
            const { ctx, chartArea: { left, right, top, bottom } } = chart;
            const xAxis = (left + right) / 2;
            const yAxis = (top + bottom) / 2;

            // retrieve value from options({firstRowText, secondRowText}) in Doughnut component
            const { firstRowText, secondRowText } = chart.options;
            // style text and save styling setting
            ctx.save();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // First row
            ctx.font = 'bold 24px sans-serif';
            ctx.fillStyle = '#1f2937';
            // fillText(text, x, y)

            ctx.fillText(`$${firstRowText}`, xAxis, yAxis - 12);

            // Second row
            ctx.font = '14px sans-serif';
            ctx.fillStyle = '#6b7280';
            // fillText(text, x, y)
            ctx.fillText(secondRowText, xAxis, yAxis + 16);

            ctx.restore();
        }
    };

    return (
        <Doughnut
            data={data}
            options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                firstRowText,
                secondRowText,
                plugins: {
                    legend: {
                        display: true,
                        position: 'right',
                        align: 'center',
                        labels: {
                            font: {
                                size: 16,
                            },
                            boxWidth: 10,
                            boxHeight: 10,
                            padding: 14,
                            usePointStyle: true,
                        }
                    }
                }
            }}
            plugins={[centerTextPlugin]}
        />
    )
};
export default DonutChart;