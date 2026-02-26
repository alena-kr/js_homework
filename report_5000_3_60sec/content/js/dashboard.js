/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 1.7719932022440836, "KoPercent": 98.22800679775591};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.011725261341613263, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.012018180935897644, 500, 1500, "GET  /character/id"], "isController": false}, {"data": [0.01141335936043515, 500, 1500, "DELETE /character/id"], "isController": false}, {"data": [0.011669693152507621, 500, 1500, "PUT /character/id"], "isController": false}, {"data": [0.0117786862379021, 500, 1500, "GET  /characters"], "isController": false}, {"data": [0.011740372677542302, 500, 1500, "POST /character"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 922069, 905730, 98.22800679775591, 107.79591657457331, 0, 73143, 21.0, 63.0, 79.0, 3080.980000000003, 5112.579219641481, 13720.882845248276, 19.001353855355884], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["GET  /character/id", 185469, 182010, 98.13499830160296, 106.04902706112476, 0, 71605, 1.0, 28.0, 58.0, 1557.0, 1028.623244670231, 2597.9887810458354, 2.4177650620743396], "isController": false}, {"data": ["DELETE /character/id", 182374, 179661, 98.51239760053517, 99.89234211016893, 0, 73140, 1.0, 28.0, 58.0, 1893.0, 1011.4357336172857, 2557.1697046733575, 3.44944630695683], "isController": false}, {"data": ["PUT /character/id", 183381, 180062, 98.19010693583304, 113.54059035559854, 0, 73143, 1.0, 28.0, 58.0, 1823.800000000032, 1017.0204978038066, 2569.8841409265606, 4.777851203746838], "isController": false}, {"data": ["GET  /characters", 186396, 182895, 98.12174080988862, 110.17269683898775, 0, 71604, 1.0, 28.0, 58.0, 1825.9800000000032, 1033.5237039090657, 3413.4927690514974, 3.5723831265594677], "isController": false}, {"data": ["POST /character", 184449, 181102, 98.18540626406215, 109.25384794712834, 0, 72327, 1.0, 28.0, 58.0, 1830.9800000000032, 1022.9435644882203, 2584.8056077798483, 4.787529523478748], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["The operation lasted too long: It took 64,879 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,605 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,358 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,480 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 70,009 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,882 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 3, 3.312245371137094E-4, 3.2535526083189004E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,005 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,547 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, 5.520408951895157E-4, 5.4225876805315E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,572 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, 5.520408951895157E-4, 5.4225876805315E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,987 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,156 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,606 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 604, 0.06668654013889348, 0.06550485918082052], "isController": false}, {"data": ["The operation lasted too long: It took 62,043 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,749 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,548 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,571 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,498 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,854 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,883 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 9, 9.936736113411282E-4, 9.760657824956701E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,038 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,956 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,760 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,180 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,017 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,696 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,551 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,000 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,884 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,549 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,035 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,330 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,810 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,162 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,482 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,201 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 904295, 99.84156426308061, 98.07237853132466], "isController": false}, {"data": ["The operation lasted too long: It took 71,604 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,642 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,573 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,009 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,483 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,451 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,984 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,335 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,321 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,543 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 6, 6.624490742274188E-4, 6.507105216637801E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,002 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,511 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,744 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,158 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,885 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, 5.520408951895157E-4, 5.4225876805315E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,194 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,574 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 6, 6.624490742274188E-4, 6.507105216637801E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,997 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,181 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 70,011 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,750 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,341 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,882 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,545 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 6, 6.624490742274188E-4, 6.507105216637801E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,746 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,832 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,013 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,576 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, 5.520408951895157E-4, 5.4225876805315E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,855 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 73,143 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,323 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 72,327 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,875 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,680 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,941 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,088 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,210 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,939 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,492 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,741 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,185 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 69,964 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,179 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,662 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,186 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,191 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,030 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,552 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,532 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,880 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 70,010 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 3, 3.312245371137094E-4, 3.2535526083189004E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,099 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,187 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,110 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,664 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,660 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,489 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, 5.520408951895157E-4, 5.4225876805315E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,490 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 9, 9.936736113411282E-4, 9.760657824956701E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,944 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,486 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,884 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 7, 7.728572532653219E-4, 7.5916227527441E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,178 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,743 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,477 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,198 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,211 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,738 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,945 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,011 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,621 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,439 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["404/Not Found", 602, 0.06646572378081768, 0.06528795567359927], "isController": false}, {"data": ["The operation lasted too long: It took 64,881 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, 4.4163271615161253E-4, 4.3380701444252E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,643 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,530 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,802 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,484 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,336 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 9, 9.936736113411282E-4, 9.760657824956701E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,159 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 65,544 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 71,575 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,034 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,193 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,645 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, 2.2081635807580626E-4, 2.1690350722126E-4], "isController": false}, {"data": ["The operation lasted too long: It took 67,023 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 61,861 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 64,874 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,668 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,947 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,940 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 62,041 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,450 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,747 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 66,949 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 63,636 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 68,184 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}, {"data": ["The operation lasted too long: It took 60,756 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 1, 1.1040817903790313E-4, 1.0845175361063E-4], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 922069, 905730, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 904295, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 604, "404/Not Found", 602, "The operation lasted too long: It took 66,883 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 9, "The operation lasted too long: It took 66,490 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 9], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["GET  /character/id", 185469, 182010, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 181846, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 108, "The operation lasted too long: It took 71,574 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, "The operation lasted too long: It took 66,883 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, "The operation lasted too long: It took 66,489 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2], "isController": false}, {"data": ["DELETE /character/id", 182374, 179661, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 178940, "404/Not Found", 602, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 119, "", "", "", ""], "isController": false}, {"data": ["PUT /character/id", 183381, 180062, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 179900, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 101, "The operation lasted too long: It took 65,543 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, "The operation lasted too long: It took 65,547 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, "The operation lasted too long: It took 71,572 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 3], "isController": false}, {"data": ["GET  /characters", 186396, 182895, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 182735, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 114, "The operation lasted too long: It took 66,884 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 4, "The operation lasted too long: It took 61,885 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2, "The operation lasted too long: It took 60,336 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 2], "isController": false}, {"data": ["POST /character", 184449, 181102, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:3001 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 180874, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 162, "The operation lasted too long: It took 66,883 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, "The operation lasted too long: It took 66,490 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5, "The operation lasted too long: It took 60,336 milliseconds, but should not have lasted longer than 60,000 milliseconds.", 5], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
