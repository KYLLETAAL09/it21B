class LineChart{
      constructor(canvasId, dataUr){
        this.canvasId = canvasId;
        this.dataUrl = dataUrl;
        this.chart = null;
      }

      renderChart(data){
        const ctx = document.getElementById(this.canvasId).getContext("2d");

        this.chart = new Chart(ctx,{
          type:"line",
          data:{
             labels: data.labels,
               datasets:[{
                 label:"Monthly Data",
                 data: data.values,
                 borderwidth:1
               }]
          },

          options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
          }
        })

           }
    }

     async fetchData();{
        try{
            const response = await fetch(this.dataUrl);

            if(!response.ok) throw new Error('Failrd to load data:${response.statusText}');

            const data = await response.json();
            return data;

        } catch {
            console.error("Error fetching data:", error);
            return null;

        }
     }
      
      async init();{
        const data = await this.fetchData();
        if(Data){
            this.renderChart(data);
        }
      }
    document.addEventListener("DOMcontentLoaded", () =>{
        const chart = new LineChart("lineChart","linedata.json");
        chary.init();
    });
</script>
</html>
