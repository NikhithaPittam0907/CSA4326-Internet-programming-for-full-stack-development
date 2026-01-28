<?php
$file=fopen("data.txt","r");
echo"<h3>Stored Data:</h3>";
while(!feof($file)){
    echo fgets($file)."<br>";
}
fclose($file);
?>
