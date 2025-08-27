const url = "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json";

fetch(url)
.then(response => response.json())
.then(data => {
const dataset = data.data; // Array of [date, GDP] pairs
createBarChart(dataset);
})
.catch(error => console.error("Error fetching data:", error));function createBarChart(dataset) {
const margin = { top: 60, right: 30, bottom: 60, left: 60 };
const width = 800 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

// Create SVG container
const svg = d3.select("#chart")
.append("svg")
.attr("width", width + margin.left + margin.right)
.attr("height", height + margin.top + margin.bottom)
.append("g")
.attr("transform", `translate(${margin.left}, ${margin.top})`);

// X-axis: Dates
const xScale = d3.scaleTime()
.domain([
new Date(dataset[0][0]), // First date
new Date(dataset[dataset.length - 1][0]) // Last date
])
.range([0, width]);

// Y-axis: GDP
const yScale = d3.scaleLinear()
.domain([0, d3.max(dataset, d => d[1])])
.range([height, 0]);

// Create bars
svg.selectAll("rect")
.data(dataset) 
.enter()
.append("rect")
.attr("x", d => xScale(new Date(d[0])))
.attr("y", d => yScale(d[1]))
.attr("width", width / dataset.length)
.attr("height", d => height - yScale(d[1]))
.attr("class", "bar")
.attr("data-date", d => d[0])
.attr("data-gdp", d => d[1])
.on("mouseover", function(event, d) {
// Tooltip logic hereconst tooltip = d3.select("#tooltip");

const tooltip = d3.select("#tooltip");
tooltip
.style("left", `${event.pageX + 10}px`)
.style("top", `${event.pageY - 30}px`)
.html(`Date: ${d[0]}<br>GDP: $${d[1]} Billion`)
.attr("data-date", d[0])
.classed("hidden", false);
})
.on("mouseout", function() {
d3.select("#tooltip").classed("hidden", true);
});


// Add axes
svg.append("g")
.attr("id", "x-axis")
.attr("transform", `translate(0, ${height})`)
.call(d3.axisBottom(xScale));

svg.append("g")
.attr("id", "y-axis")
.call(d3.axisLeft(yScale));

// Add labels
svg.append("text")
.attr("x", width / 2)
.attr("y", -20)
.attr("text-anchor", "middle")
.text("United States GDP (1947-2015)");

svg.append("text")
.attr("transform", "rotate(-90)")
.attr("x", -height / 2)
.attr("y", -40)
.attr("text-anchor", "middle")
.text("GDP (Billions USD)");
}