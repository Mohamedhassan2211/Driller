# Driller Plugin

## Functionality

Explore features from layers in a cascading style, by selecting level one layer from a drop-down list
which will highligth and zoom on the selected features then a new drop-down list will appear for level two layer filtered by the previous level features
and so one based on the number of levels configured.

## Project Assets

The Driller plugin utilizes a hierarchical data structure with multiple layers to provide comprehensive geographical data exploration:

### Layer One - City Search
The first layer is responsible for searching and selecting cities. This layer provides:
- A dropdown list to search and select cities
- Geographical boundaries and location data for each city
- Ability to highlight and zoom to the selected city on the map
- Acts as the primary filter for all subsequent layers

### Layer Two - City Details
The second layer displays detailed information inside the selected cities, including:
- Districts, neighborhoods, or zones within the city
- Specific features and attributes related to the selected city
- Filtered data based on the city selected in Layer One
- Detailed properties and characteristics of sub-regions within cities


## Settings

#### WMS Versions
WMS tested version is 1.0.0

#### Admin data settings
![drillerdata](/docs/mna-driller-plugin/1.0.0/drillerdata.png)

#### dataSettings

Her we have five cascading layers, at least add the first two layers each layer have its own level field and code field
where the code field is the field existing in each level and connecting this level with the previous one and the level field is the code field of all the previous levels 

##### level One Layer
Here you will select the first level layer
###### code Field
Select the code field of level one layer, mandatory field

##### level Two Layer
Here you will select the second level layer
###### code Field
Select the code field of level two layer, mandatory field
###### level One Field
It is the relational field of level one layer (the code field of level one), mandatory field

##### level Three Layer
Here you will select the third level layer
###### code Field
Select the code field of level three layer, mandatory field
###### level One Field
It is the relational field of level one layer (the code field of level one) , optional field
###### level Two Field
It is the relational field of level two layer (the code field of level two), mandatory field

##### level Four Layer
Here you will select the fourth level layer
###### code Field
Select the code field of level four layer, mandatory field
###### level One Field
It is the relational field of level one layer (the code field of level one), optional field
###### level Two Field
It is the relational field of level two layer (the code field of level two), optional field
###### level Three Field
It is the relational field of level three layer (the code field of level three), mandatory field

##### level Five Layer
Here you will select the fifth level layer
###### code Field
Select the code field of level five layer, mandatory field
###### level One Field
It is the relational field of level one layer (the code field of level one), optional field
###### level Two Field
It is the relational field of level two layer (the code field of level two), optional field
###### level Three Field
It is the relational field of level three layer (the code field of level three), optional field
###### level Four Field
It is the relational field of level four layer (the code field of level four), mandatory field
![drillerLayers](/docs/mna-driller-plugin/1.0.0/drillerLayers.png)
  