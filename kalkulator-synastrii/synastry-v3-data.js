/* === SYNASTRIA V3 — DANE ASTRONOMICZNE I NLG === */
(function () {
  'use strict';
  const CHIRON_JD0 = 2427800.5;
  const CHIRON_STEP = 30;
  const CHIRON_LON = [65.7087,64.7094,64.7205,65.7675,67.6178,69.9229,72.3052,74.3911,75.8273,76.325,75.7623,74.3285,72.5776,71.234,70.8411,71.5607,73.2306,75.5215,78.0514,80.4329,82.2885,83.2765,83.1719,82.0155,80.2421,78.5914,77.7574,78.0738,79.4828,81.6918,84.3199,86.9692,89.2436,90.7614,91.2097,90.4777,88.833,86.9581,85.6684,85.5005,86.549,88.587,91.2453,94.1178,96.7945,98.8661,99.9521,99.8018,98.4826,96.5318,94.8162,94.0892,94.6578,96.4073,98.9997,102.0259,105.0649,107.6904,109.4768,110.06,109.3,107.505,105.4762,104.1493,104.1039,105.4103,107.8006,110.8744,114.2017,117.3457,119.8563,121.2932,121.3359,120.0132,117.9117,116.0318,115.2512,115.9233,117.9223,120.8836,124.3739,127.948,131.1471,133.493,134.5402,134.0493,132.2675,130.0512,128.4964,128.3307,129.6887,132.3052,135.7609,139.6041,143.3733,146.5816,148.7231,149.3661,148.3923,146.2909,144.1309,142.9977,143.4315,145.3915,148.5252,152.3842,156.5033,160.4002,163.5588,165.4552,165.6986,164.3232,162.0463,160.0617,159.366,160.3206,162.7612,166.2858,170.4306,174.7166,178.6387,181.6565,183.2483,183.0977,181.4094,179.0816,177.3386,177.0434,178.4081,181.1899,184.9614,189.2477,193.5545,197.3558,200.1013,201.3023,200.7529,198.831,196.5524,195.0892,195.1489,196.823,199.819,203.6961,207.9701,212.1317,215.642,217.9627,218.6752,217.7188,215.637,213.4975,212.3547,212.7482,214.6677,217.7861,221.6534,225.7759,229.6325,232.6866,234.442,234.5896,233.2409,231.0848,229.1775,228.4082,229.1442,231.2833,234.4685,238.2396,242.0946,245.5104,247.9739,249.065,248.6214,246.9408,244.8221,243.2479,242.9119,244.0121,246.362,249.5745,253.1782,256.6673,259.5325,261.3118,261.697,260.7017,258.8038,256.8579,255.717,255.865,257.342,259.8846,263.0766,266.438,269.4706,271.6996,272.7447,272.4432,271.0017,269.0472,267.4199,266.7962,267.4525,269.2906,271.9809,275.083,278.116,280.6054,282.137,282.4445,281.5387,279.814,277.9877,276.8116,276.7578,277.9117,280.0598,282.8202,285.7384,288.3477,290.2183,291.0239,290.643,289.2747,287.4688,285.9538,285.3292,285.8561,287.4569,289.8282,292.5531,295.1787,297.2702,298.4669,298.5598,297.5972,295.9594,294.2882,293.2386,293.2176,294.2905,296.2493,298.7273,301.2929,303.5136,305.0081,305.5096,304.955,303.5742,301.8912,300.5553,300.0765,300.6572,302.1969,304.3923,306.8411,309.1185,310.8321,311.6768,311.5081,310.4307,308.8427,307.3428,306.4993,306.6347,307.7616,309.6513,311.9397,314.2157,316.0827,317.21,317.3935,316.637,315.2183,313.6582,312.5414,312.2853,313.0145,314.5847,316.6795,318.9075,320.8731,322.2281,322.7253,322.2887,321.0883,319.5528,318.2482,317.6585,318.013,319.2579,321.1336,323.2751,325.2924,326.8266,327.5986,327.4704,326.5178,325.0733,323.6587,322.7951,322.8034,323.7234,325.3605,327.3831,329.4119,331.0821,332.0914,332.2525,331.5623,330.2599,328.8045,327.7269,327.4223,328.0232,329.407,331.2835,333.2888,335.0564,336.2669,336.6949,336.2715,335.1486,333.7124,332.4794,331.8992,332.192,333.3129,335.0197,336.9699,338.7999,340.1778,340.8487,340.6888,339.7717,338.4059,337.0735,336.258,336.2584,337.1102,338.6272,340.4944,342.3548,343.8684,344.7568,344.8516,344.1576,342.9048,341.526,340.5171,340.2446,340.8255,342.1359,343.8947,345.7557,347.3748,348.4557,348.7932,348.3321,347.2267,345.8498,344.6911,344.1697,344.4822,345.5721,347.199,349.033,350.7295,351.9778,352.5431,352.3183,351.3874,350.0569,348.7925,348.0499,348.0998,348.9584,350.4328,352.2144,353.9611,355.352,356.128,356.1385,355.4028,354.1583,352.832,351.8994,351.6975,352.3174,353.6203,355.3247,357.0954,358.6047,359.5738,359.815,359.2895,358.1655,356.8204,355.7319,355.2929,355.6694,356.7836,358.3877,360.1574,361.7612,362.9042,363.368,363.0627,362.0895,360.767,359.559,358.9012,359.0333,359.9438,361.4253,363.1694,364.8437,366.1412,366.8177,366.7383,365.9406,364.6796,363.3904,362.5369,362.4276,363.1215,364.459,366.1533,367.8748,369.3071,370.1839,370.3318,369.7298,368.5669,367.2362,366.2137,365.8694,366.3364,367.5101,369.131,370.8761,372.4221,373.4851,373.8586,373.4684,372.4369,371.1044,369.9435,369.3753,369.608,370.5989,372.1226,373.8671,375.5058,376.7399,377.3343,377.1674,376.2968,375.0026,373.7377,372.9616,372.9557,373.7458,375.1488,376.8688,378.5783,379.9664,380.7744,380.8388,380.1555,378.9391,377.6074,376.6436,376.3984,376.9718,378.2307,379.9014,381.6587,383.1831,384.1954,384.4954,384.0217,382.9206,381.562,380.4364,379.9558,380.2983,381.3896,382.9853,384.7671,386.4087,387.6136,388.1501,387.9048,386.9549,385.6115,384.3545,383.6468,383.7469,384.648,386.1426,387.9239,389.6618,391.0457,391.8168,391.8148,391.0497,389.7648,388.4122,387.4918,387.3414,388.0299,389.3961,391.1507,392.9627,394.5102,395.511,395.7633,395.2134,394.0315,392.6249,391.513,391.1079,391.5626,392.7724,394.4724,396.3348,398.0282,399.2509,399.7654,399.4587,398.4247,397.0104,395.7348,395.0764,395.2776,396.3021,397.9178,399.8044,401.6239,403.0585,403.8397,403.8007,402.9587,401.5878,400.1849,399.2811,399.2116,400.0204,401.5195,403.4018,405.3257,406.9595,408.0084,408.2579,407.6512,406.3791,404.8943,403.761,403.4074,403.97,405.3177,407.1642,409.1676,410.9847,412.2989,412.8544,412.5245,411.4102,409.898,408.5621,407.9164,408.2023,409.3605,411.1355,413.1897,415.1713,416.7449,417.6193,417.6044,416.7098,415.2355,413.7366,412.7992,412.7784,413.7052,415.3682,417.4402,419.5629,421.3856,422.5878,422.9238,422.3125,420.9515,419.3445,418.1271,417.7729,418.4231,419.9274,421.9775,424.2128,426.2698,427.8042,428.5223,428.2582,427.0959,425.4546,423.9859,423.2777,423.6022,424.893,426.8742,429.1871,431.458,433.3226,434.4485,434.5938,433.7247,432.1442,430.476,429.4049,429.3533,430.3676,432.2223,434.5683,437.0241,439.2099,440.7627,441.376,440.9011,439.4993,437.7144,436.2926,435.8171,436.4816,438.1381,440.4595,443.0607,445.5489,447.5378,448.6696,448.6923,447.6104,445.8326,444.1069,443.1702,443.4018,444.7708,446.9921,449.683,452.4406,454.8614,456.5507,457.1703,456.5684,454.9688,453.0398,451.633,451.3454,452.3161,454.336,457.038,460.012,462.8417,465.1078,466.4089,466.454,465.2531,463.299,461.4709,460.5887,461.0285,462.713,465.3147,468.4222,471.609,474.4412,476.4787,477.3242,476.7765,475.0691,472.9708,471.4684,471.2347,472.4092,474.7517,477.8651,481.3153,484.6597,487.44,489.1935,489.5475,488.4413,486.375,484.3458,483.3264,483.7806,485.645,488.5737,492.1324,495.8714,499.327,502.0106,503.4436,503.3084,501.7307,499.4785,497.687,497.2194,498.3276,500.8004,504.2294,508.1602,512.1277,515.6422,518.1849,519.2768,518.6896,516.7607,514.4819,513.0248,513.0941,514.7658,517.7327,521.5536,525.7603,529.8693,533.3637,535.7041,536.4366,535.4539,533.3005,531.1143,530.0177,530.5503,532.659,535.9807,540.0568,544.4071,548.5283,551.8814,553.9253,554.2652,552.9411,550.6745,548.6617,547.9136,548.8173,551.2309,554.7616,558.9406,563.2746,567.2419,570.2939,571.9177,571.8164,570.1956,567.911,566.1355,565.7268,566.9334,569.5498,573.1656,577.3041,581.459,585.0979,587.6828,588.764,588.1817,586.3151,584.1068,582.6379,582.5858,584.0686,586.8288,590.4424,594.4239,598.2582,601.4148,603.3942,603.8483,602.7868,600.7567,598.732,597.6477,597.9876,599.7473,602.6214,606.1708,609.902,613.2991,615.8543,617.1382,616.9414,615.463,613.3914,611.6691,611.0457,611.8112,613.8488,616.8082,620.2341,623.6297,626.4924,628.3626,628.9156,628.112,626.341,624.3808,623.0779,622.9734,624.1769,626.4726,629.4689,632.6982,635.6705,637.9172,639.0558,638.8992,637.5978,635.7059,634.0213,633.2363,633.6784,635.2986,637.7988,640.7556,643.698,646.1588,647.727,648.1281,647.342,645.7094,643.8955,642.637,642.4324,643.4092,645.3872,648.0051,650.8203,653.374,655.2424,656.0989,655.8069,654.5307,652.7739,651.2347,650.5168,650.9099,652.3673,654.608,657.2286,659.7855,661.8505,663.0658,663.2171,662.3324,660.7571,659.0993,658.0026,657.8879,658.8461,660.6909,663.0705,665.5628,667.7425,669.2332,669.7679,669.2727,667.9534,666.3038,664.954,664.4161,664.91,666.3544,668.4608,670.8373,673.0666,674.7619,675.6204,675.4926,674.4682,672.9214,671.4297,670.5545,670.6277,671.6777,673.4901,675.7112,677.937,679.7767,680.9032,681.1116,680.3969,679.0194,677.4797,676.3511,676.0538,676.7238,678.229,680.263,682.4417,684.3752,685.7197,686.229,685.8226,684.6584,683.1484,681.8458,681.2318,681.5425,682.7343,684.5567,686.6519,688.6354,690.1526,690.9267,690.8177,689.8943,688.4758,687.0714,686.1961,686.1738,687.0519,688.6438,690.6244,692.6195,694.2687,695.2727,695.444,694.7753,693.496,692.0545,690.9742,690.6499,691.2191,692.5655,694.4047,696.3779,698.1229,699.3229,699.7538,699.3443,698.2401,696.8186,695.5884,694.9969,695.2667,696.3578,698.0329,699.9538,701.7607,703.1248,703.7929,703.6404,702.7371,701.3844,700.0578,699.2371,699.222,700.0514,701.5424,703.3838,705.222,706.7202,707.6019,707.6988,707.0135,705.7713,704.3994,703.3901,703.1086,703.6736,704.9637,706.7008,708.5418,710.1453,711.2169,711.5526,711.0959,709.9984,708.6287,707.4723,706.9468,707.2491,708.3243,709.934,711.7508,713.4324,714.6704,715.2313,715.0079,714.0824,712.7581,711.4976,710.7546,710.7992,711.648,713.1093,714.8767,716.6102,717.9912,718.7616,718.7714,718.0388,716.7992,715.4774,714.5467,714.3431,714.9573,716.2513,717.9451,719.7051,721.2053,722.1685,722.4077,721.8837,720.7635,719.4224,718.3369,717.8987,718.2732,719.3823,720.9791,722.7407,724.3371,725.475,725.9365,725.6315,724.6605,723.3413,722.1367,721.4814,721.614,722.5225,723.9999,725.7387,727.408,728.7017,729.3761,729.2966,728.5003,727.2417,725.9553,725.1045,724.9971,725.6916,727.028,728.7198,730.4385,731.8686,732.7446,732.8929,732.292,731.1303,729.8011,728.7808,728.439,728.908,730.0826,731.7034,733.4483,734.9947,736.0586,736.4334,736.0442,735.0131,733.6808,732.5207,731.9543,732.1894,733.1826,734.7086,736.4556,738.0969,739.3339,739.9313,739.7664,738.8958,737.6001,736.3336,735.5574,735.5536,736.3471,737.7539,739.4783,741.1929,742.5866,743.3997,743.4672,742.784,741.5646,740.229,739.2628,739.0181,739.5946,740.8586,742.5357,744.3005,745.833,746.8526,747.1577,746.6852,745.5806,744.2159,743.0847,742.6021,742.9471,744.0443,745.648,747.4394,749.0916,750.307,750.8515,750.6093,749.6564,748.3052,747.0398,746.3275,746.4282,747.3348,748.8386,750.632,752.3835,753.7812,754.5637,754.568,753.8018,752.5089,751.1455,750.2168,750.0642,750.7572,752.1336,753.9022,755.7309,757.2958,758.3125,758.5758,758.0286,756.8398,755.4205,754.2965,753.8858,754.3429,755.5625,757.2781,759.1601,760.8753,762.1192,762.6504,762.3515,761.3139,759.8868,758.5959,757.9273,758.1274,759.1603,760.7924,762.7013,764.547,766.0083,766.813,766.7889,765.949,764.5672,763.1467,762.2276,762.1522,762.9666,764.4817,766.3881,768.3421,770.0088,771.0892,771.3626,770.7662,769.4879,767.9846,766.8312,766.4653,767.0286,768.3899,770.2613,772.2984,774.1547,775.509,776.099,775.7903,774.6781,773.1497,771.789,771.1232,771.4023,772.5698,774.3689,776.4594,778.4861,780.1091,781.0304,781.0508,780.1702,778.6856,777.1595,776.1934,776.1562,777.085,778.7688,780.878,783.0512,784.9329,786.1956,786.5832,786.0025,784.6424,783.0096,781.7554,781.3723,782.0134,783.5318,785.618,787.9076,790.0324,791.6412,792.4299,792.2179,791.0746,789.4145,787.9028,787.1512,787.4513,788.7451,790.7569,793.1249,795.471,797.4243,798.6419,798.8654,798.0411,796.4582,794.7466,793.6173,793.521,794.5207,796.3951,798.7933,801.329,803.6164,805.2823,806.0039,805.6088,804.2337,802.4159,800.9242,800.3795,801.0045,802.6626,805.0268,807.7079,810.3074,812.43,813.7029,813.8482,812.8371,811.0541,809.2574,808.2266,808.3854,809.7271,811.9723,814.7356,817.6085,820.1797,822.0416,822.8319,822.3603,820.808,818.8288,817.31,816.9093,817.8106,819.8218,822.5763,825.6588,828.6467,831.1109,832.6306,832.8767,831.8028,829.855];
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const norm360 = (d) => ((d % 360) + 360) % 360;
  const angSep = (a, b) => { const d = Math.abs(norm360(a) - norm360(b)); return d > 180 ? 360 - d : d; };

  const V3_JUPITER_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:-2px;" xmlns="http://www.w3.org/2000/svg"><g transform="translate(12,12)"><path d="M-5,-4 C-5,-8 1,-8 1,-4 C1,1 -5,1 -5,4 L7,4 M3,-4 L3,10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></svg>';

  function calcChironLon(jd) {
    const u = (jd - CHIRON_JD0) / CHIRON_STEP;
    if (u <= 0) return norm360(CHIRON_LON[0]);
    if (u >= CHIRON_LON.length - 1) return norm360(CHIRON_LON[CHIRON_LON.length - 1]);
    const i = Math.floor(u), t = u - i;
    const p0 = CHIRON_LON[Math.max(0, i - 1)], p1 = CHIRON_LON[i];
    const p2 = CHIRON_LON[i + 1], p3 = CHIRON_LON[Math.min(CHIRON_LON.length - 1, i + 2)];
    const val = 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
    return norm360(val);
  }

  function calcAnglesAndVertex(chart) {
    if (!chart || !chart.hasTime || !window.SaturnPlacidus || !chart.city) return null;
    const cu = window.SaturnPlacidus.calcPlacidusCusps(chart.jd, chart.city.lat, chart.city.lon);
    const ramc = cu.armc * DEG, eps = cu.eps * DEG, phi = cu.lat * DEG;
    let vx = norm360(Math.atan2(-Math.sin(phi) * Math.cos(ramc), Math.cos(eps) * Math.sin(phi) * Math.sin(ramc) - Math.sin(eps) * Math.cos(phi)) * RAD);
    if (Math.cos(vx * DEG) * Math.sin(ramc) - Math.sin(vx * DEG) * Math.cos(eps) * Math.cos(ramc) < 0) {
      vx = norm360(vx + 180);
    }
    return {
      ac: cu[1], dc: norm360(cu[1] + 180), mc: cu[10], ic: norm360(cu[10] + 180), vx,
      cusps: Math.abs(cu.lat) < 66.55 ? { ...cu, sys: 'Placidus' } : (() => {
        const s0 = Math.floor(cu[1] / 30) * 30, ws = { armc: cu.armc, eps: cu.eps, lat: cu.lat, sys: 'Whole Sign' };
        for (let h = 1; h <= 12; h++) ws[h] = norm360(s0 + (h - 1) * 30);
        return ws;
      })()
    };
  }

  function getHouseOf(lon, cusps) {
    if (!cusps) return 1;
    if (String(cusps.sys || '').startsWith('Whole Sign')) return Math.floor(norm360(lon - cusps[1]) / 30) + 1;
    return window.SaturnPlacidus.getPlanetHousePlacidus(lon, cusps, cusps.lat, cusps.armc, cusps.eps);
  }

  function resolveRef(rawName, gender, isSecondAnonSame) {
    const M = window.SynPlMorphology;
    const g = M ? M.inferGender(rawName, gender) : (gender === 'f' ? 'f' : 'm');
    if (!rawName || rawName === 'Ona' || rawName === 'On') {
      if (isSecondAnonSame) {
        return { nom: 'pierwsza osoba', gen: 'pierwszej osoby', dat: 'pierwszej osobie', acc: 'pierwszą osobę', ins: 'pierwszą osobą', loc: 'pierwszej osobie' };
      }
      return g === 'f'
        ? { nom: 'partnerka', gen: 'partnerki', dat: 'partnerce', acc: 'partnerkę', ins: 'partnerką', loc: 'partnerce' }
        : { nom: 'partner', gen: 'partnera', dat: 'partnerowi', acc: 'partnera', ins: 'partnerem', loc: 'partnerze' };
    }
    return M ? M.inflectName(rawName, g) : { nom: rawName, gen: rawName, dat: rawName, acc: rawName, ins: rawName, loc: rawName };
  }

  function getOuterGeoLon(key, jd) {
    const A = window.Astronomy;
    if (!A) return null;
    const t = A.MakeTime(new Date((jd - 2440587.5) * 86400000));
    if (key === 'Sun') return norm360(A.SunPosition(t).elon);
    if (key === 'Moon') return norm360(A.EclipticGeoMoon(t).lon);
    return norm360(A.SphereFromVector(A.RotateVector(A.Rotation_EQJ_ECT(t), A.GeoVector(key, t, true))).lon);
  }

  const V3_ASPECTS = [
    { name: 'Koniunkcja', sym: '☌', deg: 0, tone: 'intense', color: '#C9A96E' },
    { name: 'Trygon', sym: '△', deg: 120, tone: 'harmony', color: '#34D399' },
    { name: 'Sekstyl', sym: '⚹', deg: 60, tone: 'harmony', color: '#34D399' },
    { name: 'Kwadratura', sym: '□', deg: 90, tone: 'friction', color: '#FB7185' },
    { name: 'Opozycja', sym: '☍', deg: 180, tone: 'polar', color: '#F59E0B' }
  ];

  const COMP_ASPECT_NOTES = {
    'moon-sun': { h: 'Kierunek życia i nastrój domu idą tu zgodnie, dzięki czemu ważne decyzje zapadają bez długiego tarcia.', c: 'Plany na zewnątrz zderzają się z potrzebą spokoju w domu — wyraźnie oddzielcie czas pracy od wieczorów we dwoje.' },
    'sun-venus': { h: 'Związek niesie naturalną życzliwość, łatwość wśród ludzi i dużo ciepła bez wymuszonego wysiłku.', c: 'Inne oczekiwania wobec okazywania uczuć oraz wydatków wychodzą na jaw, gdy mija pierwszy zachwyt.' },
    'mars-sun': { h: 'Ten układ daje odwagę do wspólnych przedsięwzięć i szybkich decyzji bez długiego wahania.', c: 'Rozmach zamienia się w przeciąganie liny o rację, dopóki nie ustalicie jasnego podziału ról.' },
    'saturn-sun': { h: 'Relacja buduje mocny kręgosłup i daje pewne oparcie także w trudniejszych latach.', c: 'Obowiązki i terminy potrafią przykryć zwykłą bliskość — pilnujcie wolnego wieczoru tylko dla siebie.' },
    'moon-venus': { h: 'W mieszkaniu łatwo tu o czułość, uważny dotyk i zrzucenie zmęczenia po powrocie z pracy.', c: 'Różne nawyki dbania o porządek i bliskość wymagają prostych umów zamiast zgadywania w milczeniu.' },
    'mars-moon': { h: 'Uczucia szybko przechodzą w konkretny czyn, dzięki czemu w tym związku rzadko osiada chłód.', c: 'Napięty nastrój potrafi odpalić ostre zdanie; pięć minut oddechu przed odpowiedzią ratuje cały wieczór.' },
    'moon-saturn': { h: 'Wspólne nawyki budują trwałe oparcie oraz lojalność odporną na gorszy tydzień.', c: 'Zmęczenie zamyka rozmowę na zasuwkę, dlatego lepiej mówić wprost, na ile ma się siły danego dnia.' },
    'mars-venus': { h: 'Między Wami stale pracuje wyraźne przyciąganie i chęć wychodzenia sobie naprzeciw.', c: 'Inny zegar pragnienia powoduje zgrzyt dopiero wtedy, gdy każda ze stron liczy na domyślność.' },
    'saturn-venus': { h: 'Uczucie z biegiem miesięcy nabiera powagi, trwałości i trzyma się danego słowa.', c: 'Ostrożność chłodzi spontaniczny gest — wracajcie do randek poza domowym grafikiem.' },
    'mars-saturn': { h: 'Wspólna wytrzymałość przekłada się na długi dystans i cierpliwe dowożenie trudnych celów.', c: 'Zderzenie pędu z hamulcem budzi zniecierpliwienie, dopóki nie umówicie wspólnego tempa.' },
    'jupiter-sun': { h: 'Związek rozszerza horyzonty i sprzyja wspólnym wyjazdom oraz śmiałym planom.', c: 'Łatwo obiecać za dużo w dobrym humorze — większe kroki podpierajcie konkretnym budżetem.' },
    'pluto-sun': { h: 'Więź schodzi głęboko pod powierzchnię uprzejmości i nie znosi gładkich półprawd.', c: 'Walka o wpływ bywa ostra, więc szanujcie własną przestrzeń i prawo do odrębnego zdania.' },
    'moon-pluto': { h: 'Emocjonalna pamięć sięga tu głęboko i nie zostawia miejsca na letnią obojętność.', c: 'Podejrzliwość rośnie w ciszy; otwarte nazwanie obaw rozbraja ją szybciej niż ciche sprawdzanie.' },
    'venus-pluto': { h: 'Przyciąganie ma mocny ładunek i zostaje w pamięci znacznie dłużej niż przelotne zauroczenie.', c: 'Silne emocje łatwo mieszają bliskość z chęcią kontroli bez prostych granic zaufania.' }
  };

  function computeCompositeAspects(dos) {
    const U = window.__SYNASTRY_DEEP_UTILS__;
    if (!U || !dos || !dos.posA || !dos.posB) return { aspects: [], summary: '' };
    const pts = [
      { key: 'sun', label: 'Słońce', glyph: '☉', lon: dos.compSun.lon },
      { key: 'moon', label: 'Księżyc', glyph: '☽', lon: dos.compMoon.lon },
      { key: 'mercury', label: 'Merkury', glyph: '☿', lon: U.shortArcMidpoint(dos.posA.mercury.lon, dos.posB.mercury.lon) },
      { key: 'venus', label: 'Wenus', glyph: '♀', lon: dos.compVen.lon },
      { key: 'mars', label: 'Mars', glyph: '♂', lon: dos.compMar.lon },
      { key: 'jupiter', label: 'Jowisz', glyph: V3_JUPITER_SVG, lon: U.shortArcMidpoint(dos.posA.jupiter.lon, dos.posB.jupiter.lon) },
      { key: 'saturn', label: 'Saturn', glyph: '♄', lon: U.shortArcMidpoint(dos.posA.saturn.lon, dos.posB.saturn.lon) },
      { key: 'pluto', label: 'Pluton', glyph: '♇', lon: U.shortArcMidpoint(dos.posA.pluto.lon, dos.posB.pluto.lon) }
    ].map((p) => ({ ...p, pos: U.formatPos(p.lon) }));

    const hits = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], sp = angSep(a.lon, b.lon);
        const isLum = a.key === 'sun' || a.key === 'moon' || b.key === 'sun' || b.key === 'moon';
        const maxOrb = isLum ? 5.5 : 4.2;
        for (const ad of V3_ASPECTS) {
          const orb = Math.abs(sp - ad.deg);
          if (orb > maxOrb) continue;
          const pk = [a.key, b.key].sort().join('-');
          const harm = ad.tone === 'harmony' || ad.tone === 'intense';
          const entry = COMP_ASPECT_NOTES[pk];
          const text = entry ? (harm ? entry.h : entry.c) : (harm ? 'Te dwie siły w Kompozycie wspierają się i ułatwiają dogadywanie się na co dzień.' : 'To wewnętrzne napięcie w Kompozycie wymaga jasnego podziału wspólnych zadań.');
          hits.push({ a, b, asp: ad, orb, text });
          break;
        }
      }
    }
    hits.sort((x, y) => x.orb - y.orb);
    const top = hits.slice(0, 6);
    const harmCnt = top.filter((x) => x.asp.tone === 'harmony' || x.asp.tone === 'intense').length;
    const summary = !top.length
      ? 'Wewnątrz Kompozytu planety nie tworzą ciasnych kątów, dzięki czemu związek idzie równym tempem bez gwałtownych szarpnięć.'
      : (harmCnt >= Math.ceil(top.length / 2)
        ? 'Główne punkty Kompozytu współpracują ze sobą zgodnie. Nawet po słabszym dniu łatwiej wracacie do rozmowy bez długiego noszenia urazy.'
        : 'Rdzeń Kompozytu stawia przed Wami wyraźne progi tarcia. Ta relacja krzepnie wtedy, gdy nazywacie różnice wprost, zanim urosną w milczeniu.');
    return { aspects: top, summary };
  }

  const COMP_HOUSE_MIRROR_12 = {
    1: 'Ten układ zmienia sposób, w jaki stajecie na własnych nogach. Bliskość służy tu wtedy, gdy nikt nie gubi własnego głosu.',
    2: 'Relacja uczy twardego szacunku do własnej wartości i spokojnego liczenia budżetu. Ostrożność chroni przed uporem przy zakupach.',
    3: 'Więź otwiera głowę na żywą rozmowę, humor i szybkie ustalenia. Najtrudniejsze bywa słuchanie drugiej strony do końca zdania.',
    4: 'Ten układ dotyka fundamentów domu, korzeni i własnego kąta. Pilnujcie równowagi między spokojem ścian a sprawami na zewnątrz.',
    5: 'Związek zapala radość, spontaniczny gest i chęć wyjścia poza grafik. Z czasem pilnujcie tylko, żeby zabawa nie przykryła trudnych tematów.',
    6: 'Wspólnota przekłada uczucie na konkretny porządek tygodnia, zakupy i zdrowie. Drobna pomoc na co dzień znaczy tu więcej niż wielkie hasła.',
    7: 'Więź ustawia partnerstwo i równe zasady na pierwszym planie. Uczy przejścia od samodzielnego biegu do uczciwego kompromisu.',
    8: 'Układ otwiera drzwi do głębokiego zaufania, intymności i wspólnych finansów. Spokój wraca wtedy, gdy odpuszczacie ciche sprawdziany.',
    9: 'Relacja rozszerza światopogląd, popycha w drogę i uczy odwagi. Zostawiajcie sobie prawo do różnych opinii bez przekonywania się na siłę.',
    10: 'Ta wspólnota wpływa na kierunek pracy, pozycję i nazwisko przed ludźmi. Pamiętajcie tylko, by dom nie zamienił się w drugi etat.',
    11: 'Układ otwiera na grono przyjaciół, świeże pomysły i wspólne plany na jutro. Chłód pojawia się tylko wtedy, gdy dystans wygrywa z czułością.',
    12: 'Więź dotyka cichych pragnień i potrzeby odpoczynku z dala od gwaru. Pomaga tu prosta szczerość wobec własnego zmęczenia.'
  };
  function buildAsymmetricMirror(d, dos, angA, angB) {
    const anonSame = (!d.nameA || d.nameA === 'Ona' || d.nameA === 'On') && (!d.nameB || d.nameB === 'Ona' || d.nameB === 'On') && d.genderA === d.genderB;
    const refA = resolveRef(d.nameA, d.genderA, anonSame);
    const refB = resolveRef(d.nameB, d.genderB, false);
    const compSunLon = dos.compSun.lon, compMoonLon = dos.compMoon.lon;
    const makeCard = (ref, pos, ang, sunEl) => {
      if (ang && ang.cusps) {
        const hSun = getHouseOf(compSunLon, ang.cusps);
        const hMoon = getHouseOf(compMoonLon, ang.cusps);
        const role = hSun === 1 || hSun === 5 || hSun === 9 || hSun === 10 ? 'Impuls Kierunku' : (hSun === 4 || hSun === 2 || hSun === 6 || hSun === 7 ? 'Filar Stałości' : 'Głębia Przemiany');
        return {
          who: ref.nom,
          meta: `☉ Kompozytu w ${hSun}. Domu • ☽ Kompozytu w ${hMoon}. Domu • Rola: ${role}`,
          body: `Dla ${ref.gen} ciężar tej więzi pada na sprawy ${hSun}. Domu. ${COMP_HOUSE_MIRROR_12[hSun]} Emocje najszybciej zahaczają tu o tematy ${hMoon}. Domu, więc tam rozstrzyga się poczucie oparcia.`
        };
      }
      const elMap = {
        Ogień: `Ten układ budzi u ${ref.gen} chęć ruchu, otwartych kart oraz szybszych decyzji bez długiego krążenia wokół tematu.`,
        Ziemia: `Ta relacja uczy ${ref.acc} spokojnego budowania oparcia na konkretach, słowności oraz wspólnych planach budżetu.`,
        Powietrze: `To spotkanie otwiera ${ref.acc} na żywą wymianę myśli oraz układanie przyszłości przez rozmowę.`,
        Woda: `Ten kontakt porusza u ${ref.gen} głęboką pamięć serca oraz pragnienie cichej lojalności w gorszych dniach.`
      };
      const role = (pos.mars.element === 'Ogień' || pos.mars.element === 'Powietrze') ? 'Katalizator Zmiany' : 'Kotwica Stabilności';
      return {
        who: ref.nom,
        meta: `Słońce Kompozytu: ${dos.compSun.name} • Rola: ${role}`,
        body: `${elMap[pos.moon.element] || elMap.Ziemia} Wspólny kierunek Słońca Kompozytu w znaku ${dos.compSun.gen} wymaga tu od ${ref.gen} oparcia się na żywiole ${window.SynPlMorphology ? window.SynPlMorphology.elemGen(sunEl) : sunEl}.`
      };
    };
    return {
      cardA: makeCard(refA, dos.posA, angA, dos.compSun.element),
      cardB: makeCard(refB, dos.posB, angB, dos.compSun.element)
    };
  }

  const ANGLE_TEXTS = {
    ac: 'Planeta dotyka pierwszego wrażenia, sposobu bycia i tego, co widać na progu spotkania. Od razu tworzy poczucie silnego rozpoznania.',
    dc: 'Klasyczny podpis długiego partnerstwa i wspólnego domu. Druga osoba naturalnie zajmuje miejsce kogoś wybranego na stałe.',
    mc: 'Kontakt pobudza ambicję, kierunek pracy i wspólne cele przed światem. Chętnie wspieracie swój dorobek oraz pozycję.',
    ic: 'Głębokie dotknięcie sfery domu, korzeni i miękkości za zamkniętymi drzwiami. Daje silne wrażenie powrotu do swojego miejsca.',
    vx: 'Ścisły punkt przecięcia dróg w zachodniej części horoskopu. Niesie poczucie mocnego zwrotu i trudnego do przeoczenia przyciągania.'
  };

  function buildAngleContacts(d, dos, angA, angB) {
    if (!angA && !angB) return { available: false, hits: [] };
    const U = window.__SYNASTRY_DEEP_UTILS__;
    const hits = [];
    const scanOwner = (guestName, ownerName, guestPos, ownerAng) => {
      if (!ownerAng) return;
      const targets = [
        { k: 'ac', label: 'Ascendent (AC)', lon: ownerAng.ac, maxOrb: 4.2, desc: ANGLE_TEXTS.ac },
        { k: 'dc', label: 'Descendent (DC)', lon: ownerAng.dc, maxOrb: 4.2, desc: ANGLE_TEXTS.dc },
        { k: 'mc', label: 'Medium Coeli (MC)', lon: ownerAng.mc, maxOrb: 3.8, desc: ANGLE_TEXTS.mc },
        { k: 'ic', label: 'Imum Coeli (IC)', lon: ownerAng.ic, maxOrb: 3.8, desc: ANGLE_TEXTS.ic },
        { k: 'vx', label: 'Vertex (Vx)', lon: ownerAng.vx, maxOrb: 3.2, desc: ANGLE_TEXTS.vx }
      ];
      const bodies = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'pluto', 'node'];
      const bMeta = Object.fromEntries((dos.bodyDefs || []).map((b) => [b.key, b]));
      bodies.forEach((bk) => {
        const p = guestPos[bk], bm = bMeta[bk];
        if (!p || !bm) return;
        targets.forEach((tg) => {
          const orbConj = angSep(p.lon, tg.lon);
          if (orbConj <= tg.maxOrb) {
            const tPos = U.formatPos(tg.lon);
            hits.push({
              guest: guestName, owner: ownerName, body: bm, bodySign: p.name,
              aspName: 'Koniunkcja', sym: '☌', color: '#C9A96E', orb: orbConj,
              angleLabel: tg.label, angleSign: tPos.name, note: tg.desc
            });
          }
        });
      });
    };
    if (angA) scanOwner(d.nameB, d.nameA, dos.posB, angA);
    if (angB) scanOwner(d.nameA, d.nameB, dos.posA, angB);
    hits.sort((a, b) => a.orb - b.orb);
    return { available: true, hits: hits.slice(0, 8), angA, angB };
  }

  const CHIRON_SIGNS_12 = [
    'Chiron w Baranie zostawia stary lęk przed tym, że własna decyzja wywoła cudzy sprzeciw. Najbardziej leczy partner, który nie gasi inicjatywy i nie każe prosić o zgodę w każdej sprawie.',
    'Ułożenie Chirona w Byku wiąże się z obawą przed nagłą utratą gruntu i czułości fizycznej. Spokój wraca wtedy, gdy słowa zgadzają się z czynami i nikt nie wywraca ustaleń z godziny na godzinę.',
    'Chiron w Bliźniętach rani przekonanie, że własny głos nikogo nie obchodzi albo zostaje przerwany w pół zdania. Odwaga do mówienia rośnie przy kimś, kto słucha do końca bez kpiącego uśmieszku.',
    'W znaku Raka dawna rysa dotyczy poczucia bezpieczeństwa w domu i lęku przed emocjonalnym chłodem. Napięcie odpuszcza, kiedy w trudnym dniu nie spotyka Cię zamknięta ściana milczenia.',
    'Chiron w Lwie boi się pozostania niezauważonym i niedocenionym w chwili, gdy daje z siebie najwięcej. Dawna niepewność znika przy partnerze, który umie okazać szacunek na co dzień, nie tylko od święta.',
    'Obecność Chirona w Pannie napędza surowy krytycyzm wobec siebie i lęk przed popełnieniem błędu. Największą ulgę przynosi bliskość wolna od poprawiania każdego drobiazgu.',
    'W znaku Wagi stary ślad dotyczy nierównego wkładu i obawy, że każda ostra kłótnia oznacza koniec relacji. Zaufanie krzepnie wtedy, gdy widzisz, że różnica zdań nie przekreśla więzi.',
    'Chiron w Skorpionie trzyma w pogotowiu strach przed zdradą, manipulacją albo cichą grą o kontrolę. Czujność opada wyłącznie przy otwartych kartach bez półprawd i niedopowiedzeń.',
    'Dla Chirona w Strzelcu najtrudniejsze jest poczucie utraty sensu i życia zamkniętego w ciasnym schemacie. Oddychasz spokojniej wtedy, gdy związek nie ogranicza rozwoju i dalekich planów.',
    'Chiron w Koziorożcu niesie nawyk dźwigania całego ciężaru w pojedynkę z obawy przed zawodem. Napięcie mięknie przy kimś, kto przejmuje połowę odpowiedzialności bez czekania na prośbę.',
    'Z Chironem w Wodniku wraca lęk przed odrzuceniem za inność albo wtłoczeniem w cudzą rolę. Najlepszą odpowiedzią partnera jest szacunek dla Twojego prywatnego rytmu i odrębności.',
    'Chiron w Rybach sprawia, że łatwo brać na siebie cudze napięcie i chować rozczarowania w ciszy. Zdrowsze granice buduje łagodna szczerość zamiast uciekania w domysły.'
  ];
  function classifyAttachment(moonLon, satLon, urLon, neLon, chiLon) {
    const hardMoon = (lon, orb) => {
      if (lon === null || lon === undefined) return false;
      const s = angSep(moonLon, lon);
      return s <= orb || Math.abs(s - 90) <= orb || Math.abs(s - 180) <= orb;
    };
    const moonSign = Math.floor(norm360(moonLon) / 30);
    const waterOrCardinal = [3, 6, 7, 11].includes(moonSign);
    const earthOrAir = [0, 1, 2, 9, 10].includes(moonSign);
    if (hardMoon(satLon, 7) && (hardMoon(urLon, 7) || earthOrAir)) {
      return { style: 'Strażnik Przestrzeni', tone: 'avoidant', desc: 'Pod wysokim napięciem odruchowo cofa się o krok, milknie i potrzebuje godziny osobno przed powrotem do rozmowy.' };
    }
    if (hardMoon(chiLon, 6) || hardMoon(neLon, 7) || (waterOrCardinal && hardMoon(satLon, 7))) {
      return { style: 'Czujnik Bliskości', tone: 'anxious', desc: 'W napięciu od razu wyłapuje zmianę tonu i potrzebuje prostego sygnału, że nic złego nie pękło.' };
    }
    if (hardMoon(urLon, 7)) {
      return { style: 'Niezależny Rytm', tone: 'freedom', desc: 'Wybiera bliskość z własnej chęci, dlatego sztywne nakazy i pilnowanie zegarka od razu budzą opór.' };
    }
    return { style: 'Bezpieczna Kotwica', tone: 'secure', desc: 'Trzyma równą temperaturę w sporze, słucha bez trzaskania drzwiami i jasno prosi o chwilę na oddech.' };
  }

  function buildAttachmentAndChiron(d, dos) {
    const U = window.__SYNASTRY_DEEP_UTILS__;
    const M = window.SynPlMorphology;
    const anonSame = (!d.nameA || d.nameA === 'Ona' || d.nameA === 'On') && (!d.nameB || d.nameB === 'Ona' || d.nameB === 'On') && d.genderA === d.genderB;
    const refA = resolveRef(d.nameA, d.genderA, anonSame);
    const refB = resolveRef(d.nameB, d.genderB, false);
    const gA = M ? M.inferGender(d.nameA, d.genderA) : d.genderA;
    const gB = M ? M.inferGender(d.nameB, d.genderB) : d.genderB;
    const both = M ? M.pairBoth(gA, gB) : 'oboje';

    const chiLonA = calcChironLon(d.cA.jd), chiLonB = calcChironLon(d.cB.jd);
    const chiPosA = U.formatPos(chiLonA), chiPosB = U.formatPos(chiLonB);
    const urA = getOuterGeoLon('Uranus', d.cA.jd), urB = getOuterGeoLon('Uranus', d.cB.jd);
    const neA = getOuterGeoLon('Neptune', d.cA.jd), neB = getOuterGeoLon('Neptune', d.cB.jd);

    const attA = classifyAttachment(dos.posA.moon.lon, dos.posA.saturn.lon, urA, neA, chiLonA);
    const attB = classifyAttachment(dos.posB.moon.lon, dos.posB.saturn.lon, urB, neB, chiLonB);

    let loopNote = `U ${refA.gen} i u ${refB.gen} styl bliskości pozwala wracać do rozmowy bez długiej obrazy, dopóki trzymacie się faktów zamiast zgadywania.`;
    if ((attA.tone === 'anxious' && (attB.tone === 'avoidant' || attB.tone === 'freedom')) || (attB.tone === 'anxious' && (attA.tone === 'avoidant' || attA.tone === 'freedom'))) {
      const pursuer = attA.tone === 'anxious' ? refA : refB;
      const distancer = attA.tone === 'anxious' ? refB : refA;
      loopNote = `Pod presją odpala się tu pętla pogoni i wycofania: ${pursuer.nom} szuka zapewnienia od razu, a ${distancer.nom} potrzebuje chwili oddechu za drzwiami. Z góry umówione pół godziny przerwy z godziną powrotu zdejmuje lęk obu stron.`;
    } else if (attA.tone === 'avoidant' && attB.tone === 'avoidant') {
      loopNote = `W gorszych dniach ${both} możecie zgodnie chować urazę pod grzecznym chłodem. Lepiej wyznaczyć krótki kwadrans wieczorem na nazwanie drobnych zadr wprost.`;
    }

    const chiHits = [];
    const persKeys = ['sun', 'moon', 'mercury', 'venus', 'mars'];
    const pMeta = Object.fromEntries((dos.bodyDefs || []).map((b) => [b.key, b]));
    const scanChi = (pOwner, cOwner, pPos, chiPos) => {
      persKeys.forEach((pk) => {
        const p = pPos[pk], bm = pMeta[pk];
        if (!p || !bm) return;
        const sp = angSep(p.lon, chiPos.lon);
        V3_ASPECTS.forEach((ad) => {
          const orb = Math.abs(sp - ad.deg);
          if (orb > 4.6) return;
          const harm = ad.tone === 'harmony' || ad.tone === 'intense';
          const chiMap = {
            sun: harm
              ? 'Pewność drugiej strony pomaga wyjść ze starego zwątpienia i przestać chować własne ambicje.'
              : 'Łatwo tu przypadkiem dotknąć dumy albo wrażliwości na krytykę — uważajcie na ton przy ocenach.',
            moon: harm
              ? 'Emocjonalne ciepło daje poczucie oparcia dokładnie tam, gdzie dawniej pojawiało się napięcie i nieufność.'
              : 'Zwykła zmiana nastroju potrafi uruchomić dawny lęk przed odrzuceniem — warto uspokoić sytuację wprost.',
            mercury: harm
              ? 'Rozmowa działa tu kojąco: nazwanie trudnych spraw słowem zdejmuje z nich ciężar domysłów.'
              : 'Szybka uwaga albo żart rzucony w nerwach potrafią trafić głębiej, niż widać po minie partnera.',
            venus: harm
              ? 'Czułość i akceptacja rozbrajają dawną ostrożność wobec bliskości bez wymuszonych deklaracji.'
              : 'Napięcie dotyka poczucia własnej atrakcyjności i obawy przed brakiem wzajemności — oszczędzajcie dwuznacznych uwag.',
            mars: harm
              ? 'Zdecydowane wsparcie dodaje odwagi w miejscu dawnego wahania i uczy bronić własnych granic.'
              : 'Impuls i pośpiech łatwo rozdrapują dawną ranę; w sporze powstrzymajcie pierwszy ostry odruch.'
          };
          const note = chiMap[pk] || (harm
            ? 'Bezpośrednie wsparcie drugiej osoby stopniowo zmniejsza ostrożność i uczy większego zaufania.'
            : 'Ten kontakt zahacza o dawną wrażliwość, więc w nerwach pilnujcie prostego, uczciwego tonu.');
          chiHits.push({ pOwner, cOwner, body: bm, pSign: p.name, chiSign: chiPos.name, asp: ad, orb, note });
        });
      });
    };
    scanChi(d.nameB, d.nameA, dos.posB, chiPosA);
    scanChi(d.nameA, d.nameB, dos.posA, chiPosB);
    chiHits.sort((a, b) => a.orb - b.orb);

    return {
      chiPosA, chiPosB, attA, attB, loopNote,
      chironTextA: CHIRON_SIGNS_12[chiPosA.idx], chironTextB: CHIRON_SIGNS_12[chiPosB.idx],
      chiHits: chiHits.slice(0, 6)
    };
  }

  function calcDualTransits12M(d, dos) {
    const trs = [
      { k: 'Jupiter', tk: 'jupiter', l: 'Jowisz', g: V3_JUPITER_SVG },
      { k: 'Saturn', tk: 'saturn', l: 'Saturn', g: '♄' },
      { k: 'Uranus', tk: 'uranus', l: 'Uran', g: '♅' },
      { k: 'Pluto', tk: 'pluto', l: 'Pluton', g: '♇' }
    ];
    const targets = [
      { owner: 'Kompozyt', tag: 'Kompozyt', key: 'sun', l: 'Słońce', g: '☉', lon: dos.compSun.lon },
      { owner: 'Kompozyt', tag: 'Kompozyt', key: 'moon', l: 'Księżyc', g: '☽', lon: dos.compMoon.lon },
      { owner: 'Kompozyt', tag: 'Kompozyt', key: 'venus', l: 'Wenus', g: '♀', lon: dos.compVen.lon },
      { owner: d.nameA, tag: 'A', key: 'sun', l: 'Słońce', g: '☉', lon: dos.posA.sun.lon },
      { owner: d.nameA, tag: 'A', key: 'moon', l: 'Księżyc', g: '☽', lon: dos.posA.moon.lon },
      { owner: d.nameA, tag: 'A', key: 'venus', l: 'Wenus', g: '♀', lon: dos.posA.venus.lon },
      { owner: d.nameB, tag: 'B', key: 'sun', l: 'Słońce', g: '☉', lon: dos.posB.sun.lon },
      { owner: d.nameB, tag: 'B', key: 'moon', l: 'Księżyc', g: '☽', lon: dos.posB.moon.lon },
      { owner: d.nameB, tag: 'B', key: 'venus', l: 'Wenus', g: '♀', lon: dos.posB.venus.lon }
    ];
    const now = new Date(), best = new Map(), months = [];
    for (let m = 0; m < 12; m++) {
      const mDt = new Date(now.getFullYear(), now.getMonth() + m, 15, 12, 0, 0);
      const key = `${mDt.getFullYear()}-${String(mDt.getMonth() + 1).padStart(2, '0')}`;
      const rawMo = mDt.toLocaleDateString('pl-PL', { month: 'short' }).replace('.', '');
      months.push({ key, label: rawMo.charAt(0).toUpperCase() + rawMo.slice(1), full: mDt.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' }), kind: 'calm', hits: [] });
    }
    const baseMs = Date.now();
    for (let s = 0; s <= 36; s++) {
      const dt = new Date(baseMs + s * 10 * 86400000);
      const jd = dt.getTime() / 86400000 + 2440587.5;
      const mKey = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      trs.forEach((tr) => {
        const tLon = getOuterGeoLon(tr.k, jd);
        if (tLon === null) return;
        targets.forEach((tg) => {
          const sp = angSep(tLon, tg.lon);
          V3_ASPECTS.forEach((a) => {
            const orb = Math.abs(sp - a.deg);
            if (orb > 2.0) return;
            const id = `${tr.tk}|${tg.tag}|${tg.key}|${a.name}`;
            const cur = best.get(id);
            if (!cur || orb < cur.orb) {
              const rawMo = dt.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });
              best.set(id, { tKey: tr.tk, tLabel: tr.l, tGlyph: tr.g, owner: tg.owner, tag: tg.tag, cKey: tg.key, cLabel: tg.l, cGlyph: tg.g, aspect: a.name, sym: a.sym, color: a.color, tone: a.tone, orb, dt, mKey, month: rawMo.charAt(0).toUpperCase() + rawMo.slice(1) });
            }
          });
        });
      });
    }
    const list = Array.from(best.values()).sort((a, b) => a.dt - b.dt).slice(0, 12);
    list.forEach((h) => {
      const slot = months.find((x) => x.key === h.mKey);
      if (slot) slot.hits.push(h);
    });
    months.forEach((m) => {
      if (!m.hits.length) return;
      const hasHard = m.hits.some((x) => x.tone === 'friction' || x.tone === 'polar');
      const hasSoft = m.hits.some((x) => x.tone === 'harmony' || (x.tone === 'intense' && x.tKey === 'jupiter'));
      m.kind = hasHard && hasSoft ? 'pivot' : (hasHard ? 'test' : 'close');
    });
    return { months, transits: list };
  }

  window.__SYN_V3_DATA__ = {
    V3_JUPITER_SVG, calcChironLon, calcAnglesAndVertex,
    computeCompositeAspects, buildAsymmetricMirror,
    buildAngleContacts, buildAttachmentAndChiron, calcDualTransits12M
  };
})();
