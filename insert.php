<?php
if(isset($_POST['data'])){
    $data=$_POST['data'];
    $file=fopen("data.txt","a");
    fwrite($file,$data.PHP_EOL);
    fclose($file);
    echo"Data inserted successfully<br>";
}
?>
<form method="post">
    <input type="text"name="data"placeholder="Enter data">
    <input type="submit"value="Insert">
</form>
<a href="retrieve.php">View Data</a>
