<?php
$client=new SoapClient(null,array(
"location"=>"http://localhost/calculator/server.php",
"uri"=>"http://localhost/calculator"
));

echo "Addition: ".$client->add(10,5)."<br>";
echo "Subtraction: ".$client->subtract(10,5)."<br>";
echo "Multiplication: ".$client->multiply(10,5)."<br>";
echo "Division: ".$client->divide(10,5);
?>