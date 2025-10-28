   class RadarChart {
            constructor(canvasId, dataUrl) {
                this.canvasid = canvasId;
                this.dataUrl = dataUrl;
                this.chart = null;
            }

            async fetchData() {
                try {
                    const response = await fetch(this.dataUrl);
                    if (!response.ok) throw new Error(`Failed to load data: ${response.statusText}`);

                    const data = await response.json();
                    return data;
                } catch (error) {
                    console.error("Error fetching data:", error);
                    return null;
                }
            }

            async init() {
                const data = await this.fetchData();
                if (data) this.renderChart(data);
            }

            renderChart(data) {
                const ctx = document.getElementById(this.canvasid).getContext("2d");

                this.chart = new Chart(ctx, {
                    type: "radar",
                    data: {
                        labels: data.labels,
                        datasets: data.datasets
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                position: "top"
                            },
                            title: {
                                display: true,
                                text: "Radar Chart"
                            }
                        },
                        scales: {
                            r: {
                                angleLines: {
                                    display: true
                                },
                                suggestedMin: 0,
                                suggestedMax: 100
                            }
                        }
                    }
                });
            }
        }

        document.addEventListener("DOMContentLoaded", () => {
            const chart = new RadarChart("radarChart", "radarData.json");
            chart.init();
        });