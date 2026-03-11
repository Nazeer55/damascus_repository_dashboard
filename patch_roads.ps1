$file = 'js\main.js'
$content = [System.IO.File]::ReadAllText($file, [System.Text.Encoding]::UTF8)

$oldQuery = @'
        const bbox = '33.44,36.18,33.63,36.55';
        const query = [
            '[out:json][timeout:25];',
            '(way["highway"~"^(motorway|trunk|primary|secondary)$"](', bbox, '););',
            'out body;>;out skel qt;'
        ].join('');
'@

$newQuery = @'
        const bbox = '33.44,36.18,33.63,36.55';
        // Fetch ALL road types — motorway down to residential/service
        const query = [
            '[out:json][timeout:40];',
            '(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"](', bbox, '););',
            'out body;>;out skel qt;'
        ].join('');
'@

$oldPools = @'
        // Build road list with traffic statuses
        const pools = {
            motorway: ['normal', 'normal', 'moderate', 'heavy'],
            trunk:    ['moderate', 'heavy', 'normal', 'moderate'],
            primary:  ['normal', 'moderate', 'moderate', 'heavy'],
            secondary:['normal', 'normal', 'moderate']
        };
        const speeds = { motorway: 90, trunk: 70, primary: 50, secondary: 40 };
'@

$newPools = @'
        // Traffic status pools per road type
        const pools = {
            motorway:      ['normal', 'normal', 'moderate', 'heavy'],
            trunk:         ['moderate', 'heavy', 'normal', 'moderate'],
            primary:       ['normal', 'moderate', 'moderate', 'heavy'],
            secondary:     ['normal', 'normal', 'moderate', 'heavy'],
            tertiary:      ['normal', 'normal', 'moderate'],
            residential:   ['normal', 'normal', 'normal', 'moderate'],
            unclassified:  ['normal', 'normal', 'moderate'],
            living_street: ['normal', 'normal'],
            service:       ['normal', 'normal', 'moderate']
        };
        const speeds = {
            motorway: 90, trunk: 70, primary: 50, secondary: 40,
            tertiary: 30, residential: 25, unclassified: 25,
            living_street: 15, service: 20
        };
'@

$oldHW = "            const hw = el.tags.highway || 'secondary';"
$newHW = "            const hw = el.tags.highway || 'unclassified';"

$oldBadge = "            badge.textContent = '\u2714 ' + roads.length + ' real roads loaded';"
$newBadge = "            badge.textContent = '\u2714 ' + roads.length + ' roads loaded';"

$content = $content.Replace($oldQuery, $newQuery)
$content = $content.Replace($oldPools, $newPools)
$content = $content.Replace($oldHW, $newHW)
$content = $content.Replace($oldBadge, $newBadge)

[System.IO.File]::WriteAllText($file, $content, [System.Text.Encoding]::UTF8)
Write-Host "Done"
