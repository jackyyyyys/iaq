import { ChartDataSets, ChartOptions, ChartType } from 'chart.js';
import { Color, BaseChartDirective, Label } from 'ng2-charts';

export const chartLabels: Label[] = [
  '9', '8', '7', '6', '5', '4', '3', '2', '1', 'latest'
];

export const chartOptions: ChartOptions = {
  responsive: true,
  scales: {
    xAxes: [{}],
    yAxes: [
      {
        id: 'y-axis-0',
        position: 'left',
        gridLines: {
          color: 'rgba(222, 226, 230, 1)',
        },
        ticks: {
          fontColor: 'grey',
        }
      }
    ]
  }
};

// sensor 1 red fde2e4 253,226,228 -> 248,154,161 -> 243,82,94
// sensor 2 green e2ece9 226,236,233 -> 180,206,198 -> 134,176,163
// sensor 3 blue dfe7fd 223,231,253 -> 151,177,249 -> 79,123,245

export const chartColors: Color[] = [
  { // sensor 1 red
    backgroundColor: 'rgba(253,226,228,0.3)',
    borderColor: 'rgba(243,82,94,1)',
    pointBackgroundColor: 'rgba(148,159,177,1)',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgba(148,159,177,0.8)'
  },
  { // sensor 2 green
    backgroundColor: 'rgba(226,236,233,0.3)',
    borderColor: 'rgba(134,176,163,1)',
    pointBackgroundColor: 'rgba(148,159,177,1)',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgba(148,159,177,0.8)'
  },
  { // sensor 3 blue
    backgroundColor: 'rgba(223,231,253,0.3)',
    borderColor: 'rgba(79,123,245,1)',
    pointBackgroundColor: 'rgba(148,159,177,1)',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgba(148,159,177,0.8)'
  }
];

export const chartLegend = true;
export const chartType: ChartType = 'line';
